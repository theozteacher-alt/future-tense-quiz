# Future Tense Quiz

Hit the Target (YDT, Grade 11) kitabındaki 27 future tense sorusunu çözmek için Android quiz uygulaması.

- Bölüm seçimi (Tenses Test 1–3, Consolidation Test 1–2)
- İsteğe bağlı karışık sıra
- Her sorudan sonra doğru/yanlış ve kısa Türkçe açıklama
- Sonda puan, yanlış yapılan soruların listesi ve "Yanlışları tekrar çöz"
- İnternet gerektirmez

## GitHub ile APK oluşturma

1. GitHub'da yeni bir repo aç (ör. `future-tense-quiz`). "Add a README" seçeneğini işaretleme.
2. Repo sayfasında **Add file → Upload files**'a tıkla. ZIP'ten çıkan `FutureTenseQuiz` klasörünün **içindeki** her şeyi sürükleyip bırak, sonra **Commit changes**'e bas.
   - `.github` klasörü gizli bir klasördür ve bazı bilgisayarlarda sürüklenen dosyalar arasında görünmeyebilir. Yükledikten sonra repoda `.github/workflows/build-apk.yml` dosyası yoksa:
     **Add file → Create new file** de, dosya adına `.github/workflows/build-apk.yml` yaz, bu dosyanın içeriğini yapıştır ve kaydet.
3. **Actions** sekmesine geç. "APK derle" işi otomatik başlar ve 3–5 dakika sürer. Başlamazsa "APK derle"yi seçip **Run workflow**'a bas.
4. İş yeşil tikle bitince APK'yı iki yerden indirebilirsin:
   - **Releases** (sağ sütun): `FutureTenseQuiz.apk`. Telefondan indirmek için en kolayı budur.
   - Actions'taki işin sayfasında **Artifacts** bölümü (ZIP içinde gelir).

## Telefona kurma

APK'yı telefonda aç. "Bilinmeyen kaynaklardan yüklemeye izin ver" uyarısı çıkarsa izin verip kurulumu tamamla.
Bu, Play Store dışından kurulan uygulamalar için normaldir. APK debug anahtarıyla imzalıdır.

## Soruları düzenleme

Sorular ve cevaplar `app/src/main/assets/index.html` dosyasının içindeki `QUESTIONS` listesinde.
Dosyayı GitHub'da düzenleyip kaydedince APK otomatik olarak yeniden derlenir.
