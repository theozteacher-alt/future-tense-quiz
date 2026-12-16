package com.futuretense.quiz;

import android.app.Activity;
import android.Manifest;
import android.app.AlertDialog;
import android.content.pm.PackageManager;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity {

    /** Her sürümde update.json, APK ve içerik dosyaları bu adresten (son GitHub sürümü) alınır. */
    private static final String UPDATE_BASE =
            "https://github.com/theozteacher-alt/future-tense-quiz/releases/latest/download/";
    private static final String APK_NAME = "IngilizceGramer.apk";

    private WebView webView;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;

    private File pendingApk = null;      // izin verildikten sonra kurulacak APK
    private boolean updateDialogShown = false;
    private long lastCheck = 0;
    private boolean contentPending = false;
    private PermissionRequest pendingPerm;
    private ValueCallback<Uri[]> fileCb;
    private WebView printView;
    private static final int REQ_CAM = 42, REQ_FILE = 43;
    private final android.os.Handler handler = new android.os.Handler(android.os.Looper.getMainLooper());

    // ------------------------------------------------------------------
    // Açılış
    // ------------------------------------------------------------------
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
        webView.setWebViewClient(new WebViewClient() {
            // İnternet bağlantıları (ör. ÖSYM kitapçığı) telefonun tarayıcısında / PDF okuyucusunda açılır
            @Override
            @SuppressWarnings("deprecation")
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (url != null && (url.startsWith("http://") || url.startsWith("https://"))) {
                    openExternal(url);
                    return true;
                }
                return false;
            }
        });
        settings.setMediaPlaybackRequiresUserGesture(false);
        webView.setWebChromeClient(new WebChromeClient() {
            // Optik okuma için kamera izni
            @Override
            public void onPermissionRequest(final PermissionRequest r) {
                runOnUiThread(() -> {
                    if (hasCamera()) r.grant(r.getResources());
                    else { pendingPerm = r; requestPermissions(new String[]{Manifest.permission.CAMERA}, REQ_CAM); }
                });
            }
            // "Fotoğraftan oku": galeriden resim seçme
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("image/*");
                try { startActivityForResult(Intent.createChooser(i, "Fotoğraf seç"), REQ_FILE); }
                catch (Exception e) { fileCb = null; return false; }
                return true;
            }
        });
        webView.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        setContentView(webView);

        initTts();

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(startUrl());
        }

        maybeCheck();
    }

    /** En fazla dakikada bir güncelleme kontrolü (açılışta ve uygulama her öne geldiğinde). */
    private void maybeCheck() {
        long now = System.currentTimeMillis();
        if (now - lastCheck < 60000) return;
        lastCheck = now;
        checkForUpdates();
    }

    @Override
    protected void onResume() {
        super.onResume();
        // Kullanıcı "bilinmeyen kaynak" iznini verip geri döndüyse kurulumu başlat
        if (pendingApk != null && canInstall()) {
            File apk = pendingApk;
            pendingApk = null;
            launchInstaller(apk);
        }
        maybeCheck();
    }

    // ------------------------------------------------------------------
    // İçerik: indirilmiş yeni içerik varsa onu, yoksa APK içindekini aç
    // ------------------------------------------------------------------
    private File contentDir() { return new File(getFilesDir(), "content"); }

    private int bundledContentVersion() {
        try (InputStream in = getAssets().open("content-version.txt")) {
            return Integer.parseInt(new String(readAll(in), "UTF-8").trim());
        } catch (Exception e) {
            return 0;
        }
    }

    private int downloadedContentVersion() {
        File f = new File(contentDir(), "content-version.txt");
        if (!f.exists()) return -1;
        try (InputStream in = new FileInputStream(f)) {
            return Integer.parseInt(new String(readAll(in), "UTF-8").trim());
        } catch (Exception e) {
            return -1;
        }
    }

    private String startUrl() {
        File index = new File(contentDir(), "index.html");
        if (index.exists() && downloadedContentVersion() > bundledContentVersion()) {
            return Uri.fromFile(index).toString();
        }
        return "file:///android_asset/index.html";
    }

    private boolean hasCamera() {
        return Build.VERSION.SDK_INT < 23 || checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        super.onRequestPermissionsResult(code, perms, res);
        if (code == REQ_CAM && pendingPerm != null) {
            if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED) pendingPerm.grant(pendingPerm.getResources());
            else pendingPerm.deny();
            pendingPerm = null;
        }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code == REQ_FILE && fileCb != null) {
            fileCb.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            fileCb = null;
        }
    }

    /** Optik formu Android yazdırma ekranına gönderir (yazıcı ya da "PDF olarak kaydet"). */
    private void printHtmlNow(String html, String name) {
        printView = new WebView(this);
        printView.setWebViewClient(new WebViewClient() {
            boolean done = false;
            @Override
            public void onPageFinished(WebView v, String u) {
                if (done) return;
                done = true;
                PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                pm.print(name, v.createPrintDocumentAdapter(name),
                        new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
            }
        });
        printView.loadDataWithBaseURL(null, html, "text/html", "UTF-8", null);
    }

    private void openExternal(String url) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } catch (Exception e) {
            Toast.makeText(this, "Bağlantı açılamadı.", Toast.LENGTH_LONG).show();
        }
    }

    private int installedVersionCode() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            return pi.versionCode;
        } catch (Exception e) {
            return 0;
        }
    }

    // ------------------------------------------------------------------
    // Otomatik güncelleme
    // ------------------------------------------------------------------
    private void checkForUpdates() {
        new Thread(() -> {
            try {
                JSONObject info = new JSONObject(new String(download(UPDATE_BASE + "update.json"), "UTF-8"));
                int remoteCode = info.optInt("versionCode", 0);
                int remoteContent = info.optInt("contentVersion", 0);

                if (remoteCode > installedVersionCode()) {
                    // Uygulamanın kendisi değişti: kullanıcıdan "Güncelle" onayı istenir
                    runOnUiThread(() -> showAppUpdateDialog(info.optString("versionName", "")));
                    return;
                }

                int current = Math.max(bundledContentVersion(), downloadedContentVersion());
                if (remoteContent > current) {
                    // Sadece içerik değişti: sessizce indir
                    JSONArray files = info.optJSONArray("files");
                    if (files == null || files.length() == 0) return;
                    File tmp = new File(getFilesDir(), "content_tmp");
                    deleteRecursive(tmp);
                    if (!tmp.mkdirs()) return;
                    for (int i = 0; i < files.length(); i++) {
                        String name = files.getString(i);
                        if (name.contains("/") || name.contains("..")) continue;
                        writeFile(new File(tmp, name), download(UPDATE_BASE + name));
                    }
                    writeFile(new File(tmp, "content-version.txt"),
                            String.valueOf(remoteContent).getBytes("UTF-8"));
                    File dir = contentDir();
                    deleteRecursive(dir);
                    if (!tmp.renameTo(dir)) return;
                    runOnUiThread(this::applyNewContent);
                }
            } catch (Exception ignored) {
                // İnternet yoksa veya sunucuya ulaşılamazsa uygulama mevcut içerikle çalışır
            }
        }).start();
    }

    /** Yeni içerik hazır: kullanıcı ana menüdeyse hemen yükle, değilse bir sonraki açılışta. */
    private void applyNewContent() {
        contentPending = true;
        webView.evaluateJavascript("(typeof appScreen === 'string' ? appScreen : 'menu')", value -> {
            if (!contentPending) return;
            if (value != null && value.contains("menu")) {
                contentPending = false;
                webView.loadUrl(startUrl());
                Toast.makeText(this, "Yeni içerik yüklendi", Toast.LENGTH_SHORT).show();
            } else {
                // Öğrenci başka bir ekrandaysa ana menüye dönünce yükle
                handler.postDelayed(this::applyNewContent, 3000);
            }
        });
    }

    private void showAppUpdateDialog(String versionName) {
        if (updateDialogShown || isFinishing()) return;
        updateDialogShown = true;
        new AlertDialog.Builder(this)
                .setTitle("Yeni sürüm var")
                .setMessage("Uygulamanın yeni sürümü hazır" +
                        (versionName.isEmpty() ? "" : " (" + versionName + ")") +
                        ".\n\nGüncellemek için \"Güncelle\"ye dokun, sonra açılan ekranda \"Güncelle\" / \"Yükle\"yi seç.")
                .setPositiveButton("Güncelle", (d, w) -> downloadAndInstallApk())
                .setNegativeButton("Sonra", null)
                .show();
    }

    private void downloadAndInstallApk() {
        final AlertDialog progress = new AlertDialog.Builder(this)
                .setTitle("İndiriliyor")
                .setMessage("Yeni sürüm indiriliyor, lütfen bekle...")
                .setCancelable(false)
                .show();
        new Thread(() -> {
            try {
                File dir = Build.VERSION.SDK_INT >= 24 || getExternalCacheDir() == null
                        ? new File(getCacheDir(), "updates")
                        : new File(getExternalCacheDir(), "updates");
                dir.mkdirs();
                File apk = new File(dir, APK_NAME);
                writeFile(apk, download(UPDATE_BASE + APK_NAME));
                runOnUiThread(() -> {
                    progress.dismiss();
                    if (canInstall()) {
                        launchInstaller(apk);
                    } else {
                        pendingApk = apk;
                        askInstallPermission();
                    }
                });
            } catch (Exception e) {
                runOnUiThread(() -> {
                    progress.dismiss();
                    Toast.makeText(this, "İndirilemedi. İnternet bağlantını kontrol et.", Toast.LENGTH_LONG).show();
                    updateDialogShown = false;
                });
            }
        }).start();
    }

    private boolean canInstall() {
        return Build.VERSION.SDK_INT < 26 || getPackageManager().canRequestPackageInstalls();
    }

    private void askInstallPermission() {
        new AlertDialog.Builder(this)
                .setTitle("Bir kerelik izin")
                .setMessage("Güncellemeyi kurabilmek için bir kere izin vermen gerekiyor.\n\n" +
                        "Açılan ekranda \"Bu kaynaktan izin ver\" seçeneğini aç, sonra geri dön.")
                .setPositiveButton("Tamam", (d, w) -> {
                    try {
                        startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                                Uri.parse("package:" + getPackageName())));
                    } catch (Exception e) {
                        startActivity(new Intent(Settings.ACTION_SECURITY_SETTINGS));
                    }
                })
                .setNegativeButton("Vazgeç", (d, w) -> pendingApk = null)
                .show();
    }

    @SuppressWarnings("deprecation")
    private void launchInstaller(File apk) {
        try {
            Uri uri;
            Intent intent;
            if (Build.VERSION.SDK_INT >= 24) {
                uri = FileProvider.getUriForFile(this, getPackageName() + ".fileprovider", apk);
                intent = new Intent(Intent.ACTION_INSTALL_PACKAGE);
                intent.setData(uri);
                intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            } else {
                apk.setReadable(true, false);
                uri = Uri.fromFile(apk);
                intent = new Intent(Intent.ACTION_VIEW);
                intent.setDataAndType(uri, "application/vnd.android.package-archive");
            }
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(intent);
        } catch (Exception e) {
            Toast.makeText(this, "Kurulum ekranı açılamadı.", Toast.LENGTH_LONG).show();
        }
    }

    // ------------------------------------------------------------------
    // Yardımcılar
    // ------------------------------------------------------------------
    private static byte[] download(String address) throws Exception {
        HttpURLConnection c = null;
        try {
            String url = address;
            // GitHub indirme bağlantıları başka bir alan adına yönlendirir; elle takip edilir
            for (int hop = 0; hop < 6; hop++) {
                c = (HttpURLConnection) new URL(url).openConnection();
                c.setConnectTimeout(15000);
                c.setReadTimeout(60000);
                c.setInstanceFollowRedirects(false);
                c.setRequestProperty("User-Agent", "IngilizceGramer-Android");
                int code = c.getResponseCode();
                if (code >= 300 && code < 400) {
                    String loc = c.getHeaderField("Location");
                    c.disconnect();
                    if (loc == null) throw new Exception("redirect without location");
                    url = new URL(new URL(url), loc).toString();
                    continue;
                }
                if (code != 200) throw new Exception("HTTP " + code);
                try (InputStream in = c.getInputStream()) {
                    return readAll(in);
                }
            }
            throw new Exception("too many redirects");
        } finally {
            if (c != null) c.disconnect();
        }
    }

    private static byte[] readAll(InputStream in) throws Exception {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[16384];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        return out.toByteArray();
    }

    private static void writeFile(File f, byte[] data) throws Exception {
        try (OutputStream out = new FileOutputStream(f)) {
            out.write(data);
        }
    }

    private static void deleteRecursive(File f) {
        if (f == null || !f.exists()) return;
        File[] kids = f.listFiles();
        if (kids != null) for (File k : kids) deleteRecursive(k);
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    // ------------------------------------------------------------------
    // Ses: Amerikan İngilizcesi (en-US)
    // ------------------------------------------------------------------
    private void initTts() {
        tts = new TextToSpeech(this, status -> {
            if (status != TextToSpeech.SUCCESS) return;
            int r = tts.setLanguage(Locale.US);
            if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                return;
            }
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
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, new Bundle(), uid);
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public void printHtml(String html, String name) {
            runOnUiThread(() -> printHtmlNow(html, name == null ? "Optik Form" : name));
        }

        @JavascriptInterface
        public void openUrl(String url) {
            if (url != null && (url.startsWith("https://") || url.startsWith("http://"))) {
                runOnUiThread(() -> openExternal(url));
            }
        }

        @JavascriptInterface
        public String appInfo() {
            int c = Math.max(bundledContentVersion(), downloadedContentVersion());
            try {
                return "Sürüm " + getPackageManager().getPackageInfo(getPackageName(), 0).versionName + " · içerik " + c;
            } catch (Exception e) {
                return "içerik " + c;
            }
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
