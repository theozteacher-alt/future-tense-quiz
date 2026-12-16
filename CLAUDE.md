# Çalışma kuralları (Claude için)

Bu repo "İngilizce Gramer" Android uygulamasıdır (eski adı: Future Tense Quiz). Sahibi: theozteacher-alt.

## Güncellemeleri Claude yapar
- Kullanıcı kendisi güncelleme yapmak istemiyor. Her yeni içerik veya özellik eklendiğinde
  değişikliği **Claude** yapar, `main` dalına commit edip GitHub'a gönderir.
- Push sonrası GitHub Actions ("APK derle") APK'yı otomatik derler ve Releases'e yeni sürüm ekler.
  Claude derlemeyi `gh run watch` ile izler, bitince kullanıcıya Releases'teki indirme linkini
  ve APK dosyasını verir.
- Uygulama öğrencilere WhatsApp'tan **bir kez** APK olarak gönderilir; sonraki tüm güncellemeler
  internetten otomatik gelir. Kullanıcıya indirme linki verilmez.
- Güncelleme mekanizması: uygulama açılışta
  `releases/latest/download/update.json` dosyasını okur.
  - **Sadece içerik değiştiyse** (`app/src/main/assets/*`: cümleler, sorular, arayüz HTML/JS):
    `versionCode` DEĞİŞTİRİLMEZ. Uygulama yeni içeriği sessizce indirir (öğrenci bir şey yapmaz).
  - **Uygulamanın kendisi değiştiyse** (Java, AndroidManifest, res/, izinler, logo):
    `versionCode` 1 artırılır, `versionName` güncellenir. Uygulama öğrenciye "Yeni sürüm var → Güncelle"
    penceresi gösterir. Bunu mümkün olduğunca seyrek yap; değişiklikleri tercihen içerik tarafında çöz.
- APK, GitHub secret'larındaki (`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, alias `gramer`) sabit anahtarla
  imzalanır. Anahtar ve `applicationId` ASLA değiştirilmez; değişirse telefonlar güncellemeyi kuramaz.
- İçerik yeni Android özelliği gerektirmemeli (eski APK'larla da çalışmalı); gerekiyorsa versionCode artırılır.
- Sadece belge/README değişikliklerinde commit mesajına `[skip ci]` eklenir (gereksiz sürüm çıkmasın).

## Yapı
- `app/src/main/assets/index.html` – arayüz, ana menü, Future Tense Quiz (QUESTIONS listesi), Modal Verbs ekranı, ses katmanı
- `app/src/main/assets/modals.js` – Modal Verbs cümleleri (İngilizce + Türkçe, bölümler)
- `app/src/main/java/com/futuretense/quiz/MainActivity.java` – WebView + Android TextToSpeech köprüsü (`window.AndroidTTS`, en-US / Amerikan aksanı)
- `app/src/main/res/mipmap-*` – kullanıcının verdiği "English" logosundan üretilen uygulama simgeleri
- `app/src/main/assets/omr.js` – Öğretmen Paneli (PIN): cevap anahtarları, 20 soruluk A4 optik form (yazdır/PDF), kamerayla optik okuma, sonuçlar. Veriler sadece öğretmenin telefonunda (localStorage). Öğrenci isimleri `omr_students` anahtarına eklenecek (form ve okuma ekranında kullanılır).
- `app/src/main/assets/questions.js` – Konulara Göre Sorular (içerikten otomatik üretilir)
- `.github/workflows/build-apk.yml` – imzalı APK derleme; Releases'e APK + update.json + içerik dosyalarını yükler
- `app/src/main/assets/content-version.txt` – derlemede run_number ile yazılır (içerik sürümü)

## İçerik kuralları
- Yeni cümleler her zaman İngilizce + Türkçe birlikte eklenir; başlıklar iki dilde yazılır.
- İngilizce cümleler dokununca Amerikan İngilizcesiyle (en-US) okunabilir olmalı.
- Arayüz dili Türkçe; kullanıcı öğretmen, uygulama öğrenciler (çocuklar) için.
- Push öncesi arayüz tarayıcıda (Playwright) hata vermeden açılmalı.

## Verimli çalışma (kullanıcı isteği)
- Kodlama yaparken kotayı gereksiz harcama: sadece gereken dosyaları oku, büyük dosyaları baştan
  yazmak yerine küçük düzenlemeler yap, gereksiz test/derleme tekrarı ve uzun açıklama yapma.
