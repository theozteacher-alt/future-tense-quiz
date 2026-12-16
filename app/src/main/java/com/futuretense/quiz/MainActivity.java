package com.futuretense.quiz;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity {

    private WebView webView;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().setStatusBarColor(Color.parseColor("#5C1A33"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#F6F1F3"));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        webView.setWebViewClient(new WebViewClient());
        webView.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        setContentView(webView);

        initTts();

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl("file:///android_asset/index.html");
        }
    }

    /** Amerikan İngilizcesi (en-US) metin okuma motorunu hazırlar. */
    private void initTts() {
        tts = new TextToSpeech(this, status -> {
            if (status != TextToSpeech.SUCCESS) return;
            int r = tts.setLanguage(Locale.US);
            if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                return;
            }
            // Mümkünse çevrimdışı, yüksek kaliteli bir en-US sesi seç
            try {
                Set<Voice> voices = tts.getVoices();
                Voice best = null;
                if (voices != null) {
                    for (Voice v : voices) {
                        Locale l = v.getLocale();
                        if (l == null || !"en".equals(l.getLanguage()) || !"US".equals(l.getCountry())) continue;
                        if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                        if (best == null
                                || (best.isNetworkConnectionRequired() && !v.isNetworkConnectionRequired())
                                || (best.isNetworkConnectionRequired() == v.isNetworkConnectionRequired() && v.getQuality() > best.getQuality())) {
                            best = v;
                        }
                    }
                }
                if (best != null) tts.setVoice(best);
            } catch (Exception ignored) {
                // Bazı motorlar ses listesini desteklemez; Locale.US yeterli
            }
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override
                public void onStart(String id) { callJs("onTtsStart", id); }

                @Override
                public void onDone(String id) { callJs("onTtsDone", id); }

                @Override
                @SuppressWarnings("deprecation")
                public void onError(String id) { callJs("onTtsDone", id); }
            });
            ttsReady = true;
        });
    }

    private void callJs(final String fn, final String id) {
        final String safe = id == null ? "" : id.replace("\\", "").replace("'", "");
        runOnUiThread(() -> webView.evaluateJavascript(
                "window." + fn + " && window." + fn + "('" + safe + "')", null));
    }

    /** JavaScript'ten çağrılan ses köprüsü: window.AndroidTTS */
    private class TtsBridge {
        @JavascriptInterface
        public void speak(String text, String rate, String id) {
            if (tts == null || !ttsReady || text == null) return;
            float r = 1.0f;
            try { r = Float.parseFloat(rate); } catch (Exception ignored) { }
            tts.setSpeechRate(r);
            String uid = (id == null || id.isEmpty()) ? "u" + System.currentTimeMillis() : id;
            Bundle params = new Bundle();
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, uid);
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public boolean isReady() {
            return ttsReady;
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        super.onDestroy();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        webView.saveState(outState);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        webView.evaluateJavascript(
                "(window.handleBack ? window.handleBack() : 'exit')",
                value -> {
                    if (value == null || value.contains("exit")) {
                        finish();
                    }
                });
    }
}
