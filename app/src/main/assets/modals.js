// Modal Verbs tablosu – her modal için örnek cümle ve Türkçesi
// m: modal / yapı, en: İngilizce cümle, tr: Türkçesi
const MODAL_SECTIONS = [
  {
    id: "present",
    en: "Present",
    tr: "Şimdiki / Geniş Zaman",
    form: "modal + V1",
    color: "#1f5fbf",
    items: [
      { m: "have to", en: "I have to wear a uniform at school.", tr: "Okulda üniforma giymek zorundayım." },
      { m: "can", en: "She can speak three languages.", tr: "Üç dil konuşabiliyor." },
      { m: "can't", en: "I can't swim.", tr: "Yüzemem." },
      { m: "must", en: "You must stop at a red light.", tr: "Kırmızı ışıkta durmalısın." },
      { m: "may", en: "May I come in?", tr: "Girebilir miyim?" },
      { m: "might", en: "It might rain this afternoon.", tr: "Öğleden sonra yağmur yağabilir." },
      { m: "should", en: "You should see a doctor.", tr: "Bir doktora görünmelisin." },
      { m: "ought to", en: "You ought to apologize to her.", tr: "Ondan özür dilemelisin." },
      { m: "had better", en: "You'd better hurry, or you'll miss the bus.", tr: "Acele etsen iyi olur, yoksa otobüsü kaçıracaksın." },
      { m: "had rather", en: "I had rather stay home than go out in this rain.", tr: "Bu yağmurda dışarı çıkmaktansa evde kalmayı tercih ederim." },
      { m: "could", en: "Could you open the window?", tr: "Pencereyi açabilir misiniz?" },
      { m: "will", en: "I will call you tonight.", tr: "Bu akşam seni arayacağım." },
      { m: "would rather", en: "I'd rather stay at home tonight.", tr: "Bu akşam evde kalmayı tercih ederim." },
      { m: "would prefer", en: "I'd prefer to walk.", tr: "Yürümeyi tercih ederim." },
      { m: "need to", en: "You need to sign this form.", tr: "Bu formu imzalaman gerekiyor." },
      { m: "would", en: "Would you like some tea?", tr: "Biraz çay ister misiniz?" },
      { m: "shall", en: "Shall we dance?", tr: "Dans edelim mi?" },
      { m: "would sooner", en: "I'd sooner walk than wait an hour for the bus.", tr: "Otobüsü bir saat beklemektense yürümeyi yeğlerim." },
      { m: "had sooner", en: "I had sooner walk than take that crowded bus.", tr: "O kalabalık otobüse binmektense yürümeyi yeğlerim." },
      { m: "dare", en: "I daren't tell her the truth.", tr: "Ona gerçeği söylemeye cesaret edemiyorum." },
      { m: "be going to", en: "I'm going to visit my grandparents this weekend.", tr: "Bu hafta sonu dedemleri ziyaret edeceğim." },
      { m: "was going to", en: "I was going to call you, but I forgot.", tr: "Seni arayacaktım ama unuttum." }
    ]
  },
  {
    id: "progressive",
    en: "Progressive",
    tr: "Süreklilik (şu anda yapılıyor olma)",
    form: "modal + be + V-ing",
    color: "#1e7a4f",
    items: [
      { m: "must be doing", en: "The lights are on; they must be watching TV.", tr: "Işıklar açık; televizyon izliyor olmalılar." },
      { m: "should be doing", en: "You should be studying now, not playing games.", tr: "Şu an oyun oynamak yerine ders çalışıyor olmalısın." },
      { m: "might be doing", en: "Don't call him; he might be sleeping.", tr: "Onu arama; uyuyor olabilir." },
      { m: "may be doing", en: "She isn't answering; she may be driving.", tr: "Cevap vermiyor; araba kullanıyor olabilir." },
      { m: "ought to be doing", en: "It's nine o'clock; the train ought to be arriving now.", tr: "Saat dokuz; tren şu an geliyor olmalı." },
      { m: "would rather be doing", en: "I'd rather be lying on a beach than sitting in this office.", tr: "Bu ofiste oturmaktansa bir plajda uzanıyor olmayı tercih ederdim." },
      { m: "can't be doing", en: "He can't be working; it's Sunday.", tr: "Çalışıyor olamaz; bugün pazar." },
      { m: "couldn't be doing", en: "She couldn't be sleeping; I just heard her voice.", tr: "Uyuyor olamaz; az önce sesini duydum." },
      { m: "mustn't be doing", en: "He mustn't be feeling well; he's very quiet.", tr: "İyi hissetmiyor olmalı; çok sessiz." },
      { m: "may not be doing", en: "They may not be coming to the party.", tr: "Partiye gelmiyor olabilirler." },
      { m: "might not be doing", en: "She might not be telling the truth.", tr: "Doğruyu söylemiyor olabilir." }
    ]
  },
  {
    id: "past",
    en: "Past (Perfect)",
    tr: "Geçmiş",
    form: "modal + have + V3",
    color: "#c2510f",
    items: [
      { m: "should have done", en: "You should have told me earlier.", tr: "Bana daha önce söylemeliydin." },
      { m: "ought to have done", en: "You ought to have called the police.", tr: "Polisi aramalıydın." },
      { m: "could have done", en: "We could have taken a taxi.", tr: "Taksiye binebilirdik (ama binmedik)." },
      { m: "needn't have done", en: "You needn't have brought a gift.", tr: "Hediye getirmene gerek yoktu (ama getirdin)." },
      { m: "would have done", en: "I would have helped you if you had asked.", tr: "Sorsaydın sana yardım ederdim." },
      { m: "was / were to have done", en: "She was to have started work on Monday, but she fell ill.", tr: "Pazartesi işe başlayacaktı ama hastalandı (plan gerçekleşmedi)." },
      { m: "would rather have done", en: "I'd rather have stayed at home.", tr: "Evde kalmayı tercih ederdim." },
      { m: "may have done", en: "She may have missed the bus.", tr: "Otobüsü kaçırmış olabilir." },
      { m: "might have done", en: "I might have left my keys in the car.", tr: "Anahtarlarımı arabada bırakmış olabilirim." },
      { m: "could have done (olasılık)", en: "He could have taken your book by mistake.", tr: "Kitabını yanlışlıkla almış olabilir." },
      { m: "can't have done", en: "He can't have finished already; he started five minutes ago.", tr: "Çoktan bitirmiş olamaz; beş dakika önce başladı." },
      { m: "must have done", en: "The ground is wet; it must have rained.", tr: "Yer ıslak; yağmur yağmış olmalı." },
      { m: "couldn't have done", en: "She couldn't have seen me; it was too dark.", tr: "Beni görmüş olamaz; hava çok karanlıktı." },
      { m: "mustn't have done", en: "He mustn't have heard the news; he looks so calm.", tr: "Haberi duymamış olmalı; çok sakin görünüyor." }
    ]
  },
  {
    id: "perfprog",
    en: "Perfect Progressive",
    tr: "Geçmişte Süreklilik",
    form: "modal + have been + V-ing",
    color: "#a3245c",
    items: [
      { m: "should have been doing", en: "You should have been listening in class.", tr: "Derste dinliyor olmalıydın." },
      { m: "ought to have been doing", en: "He ought to have been wearing a seatbelt.", tr: "Emniyet kemeri takıyor olmalıydı." },
      { m: "may / might / could have been doing", en: "She may have been sleeping when you called.", tr: "Sen aradığında uyuyor olabilir." },
      { m: "must have been doing", en: "You're out of breath; you must have been running.", tr: "Nefes nefesesin; koşuyor olmalısın." },
      { m: "can't have been doing", en: "He can't have been driving; he doesn't have a car.", tr: "O sırada araba kullanıyor olamaz; arabası yok." },
      { m: "mustn't have been doing", en: "She mustn't have been paying attention; she missed the sign.", tr: "Dikkat etmiyor olmalı; tabelayı kaçırdı." },
      { m: "may not / might not have been doing", en: "He might not have been telling the truth.", tr: "Doğruyu söylemiyor olabilir." },
      { m: "couldn't have been doing", en: "I couldn't have been dreaming; it felt so real.", tr: "Rüya görüyor olamazdım; her şey çok gerçekti." }
    ]
  },
  {
    id: "semi",
    en: "Semi-Modals",
    tr: "Modala Benzer İfadeler",
    form: "anlamı ve örnek cümle",
    color: "#3b4fa8",
    items: [
      { m: "be able to", note: "(= can) yapabilmek", en: "She is able to run ten kilometres.", tr: "On kilometre koşabiliyor." },
      { m: "have got to", note: "(= have to) zorunda olmak", en: "I've got to finish this report today.", tr: "Bu raporu bugün bitirmek zorundayım." },
      { m: "used to", note: "eskiden yapardı (artık değil)", en: "I used to live in Ankara.", tr: "Eskiden Ankara'da yaşardım." },
      { m: "be to", note: "(= must / be supposed to) -meli, planlanmış", en: "All students are to wear their ID cards.", tr: "Tüm öğrenciler kimlik kartlarını takmalı." },
      { m: "be due to", note: "-mesi bekleniyor (belirli bir zamanda)", en: "The train is due to arrive at 6:30.", tr: "Trenin 6.30'da gelmesi bekleniyor." },
      { m: "be supposed to", note: "-mesi gerekiyor / bekleniyor", en: "You're supposed to be here at nine.", tr: "Saat dokuzda burada olman gerekiyor." },
      { m: "be accustomed to", note: "(= be used to) alışkın olmak", en: "She is accustomed to working long hours.", tr: "Uzun saatler çalışmaya alışkın." },
      { m: "get accustomed to", note: "(= get used to) alışmak", en: "You'll soon get accustomed to the climate here.", tr: "Buradaki iklime yakında alışacaksın." }
    ]
  }
];
