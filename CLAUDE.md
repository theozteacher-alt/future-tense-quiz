# Çalışma kuralları (Claude için)

Bu repo "İngilizce Gramer" Android uygulamasıdır (eski adı: Future Tense Quiz). Sahibi: theozteacher-alt.

## Güncellemeleri Claude yapar
- Kullanıcı kendisi güncelleme yapmak istemiyor. Her yeni içerik veya özellik eklendiğinde
  değişikliği **Claude** yapar, `main` dalına commit edip GitHub'a gönderir.
- Push sonrası GitHub Actions ("APK derle") APK'yı otomatik derler ve Releases'e yeni sürüm ekler.
  Claude derlemeyi `gh run watch` ile izler, bitince kullanıcıya Releases'teki indirme linkini
  ve APK dosyasını verir.
- Her sürümde `app/build.gradle` içindeki `versionCode` 1 artırılır (telefonda güncelleme olarak
  kurulabilmesi için), `versionName` uygun şekilde güncellenir. `applicationId` değiştirilmez.
- Sadece belge/README değişikliklerinde commit mesajına `[skip ci]` eklenir (gereksiz sürüm çıkmasın).

## Yapı
- `app/src/main/assets/index.html` – arayüz, ana menü, Future Tense Quiz (QUESTIONS listesi), Modal Verbs ekranı, ses katmanı
- `app/src/main/assets/modals.js` – Modal Verbs cümleleri (İngilizce + Türkçe, bölümler)
- `app/src/main/java/com/futuretense/quiz/MainActivity.java` – WebView + Android TextToSpeech köprüsü (`window.AndroidTTS`, en-US / Amerikan aksanı)
- `app/src/main/res/mipmap-*` – kullanıcının verdiği "English" logosundan üretilen uygulama simgeleri
- `.github/workflows/build-apk.yml` – APK derleme ve Releases'e yükleme

## İçerik kuralları
- Yeni cümleler her zaman İngilizce + Türkçe birlikte eklenir; başlıklar iki dilde yazılır.
- İngilizce cümleler dokununca Amerikan İngilizcesiyle (en-US) okunabilir olmalı.
- Arayüz dili Türkçe; kullanıcı öğretmen, uygulama öğrenciler (çocuklar) için.
- Push öncesi arayüz tarayıcıda (Playwright) hata vermeden açılmalı.
