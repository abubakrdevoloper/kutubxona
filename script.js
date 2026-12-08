"use strict";

/* ==========================================================================
   AL-MA'RIFAT ELEKTRON KUTUBXONASI — TO'LIQ MA'LUMOTLAR VA TIZIM MANTIQI
   ========================================================================== */

const CATEGORIES = [
  "Barchasi",
  "Diniy-ma’rifiy",
  "O‘zbek adabiyoti",
  "Jahon adabiyoti",
  "Tarix va biografiya",
  "Falsafa va psixologiya",
  "Fan va texnologiya"
];

const STORAGE_KEYS = {
  BOOKMARKS: "almarifat_bookmarks_v1",
  LAST_BOOK: "almarifat_last_book_v1",
  SITE_THEME: "almarifat_site_theme_v1",
  READER_THEME: "almarifat_reader_theme_v1",
  FONT_SIZE: "almarifat_font_size_v1"
};

/* --------------------------------------------------------------------------
   QUR'ONI KARIM — TO'LIQ KO'P SAHIFALI SURALAR VA MA'NOLARI
   -------------------------------------------------------------------------- */
const QURAN_PAGES = [
  {
    chapter: "I bo‘lim: Al-Fotiha surasi",
    heading: "Al-Fotiha surasi (Kitobni ochuvchi)",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    paragraphs: [
      "Makka shahrida nozil bo‘lgan bu muborak sura yetti oyatdan iborat bo‘lib, Qur’oni Karimning kaliti va butun ilohiy hidoyatning jamlangan mazmunidir. Har bir namozda o‘qiladigan Al-Fotiha bandaning Parvardigoriga qilgan eng samimiy hamdu sanosi va iltijosidir.",
      "O‘zbekcha ma’nosi: Mehribon va rahmli Allohning nomi bilan boshlayman. Barcha olamlarning Parvardigori Allohga hamd bo‘lsin. U Mehribon va Rahmlidir. Qiyomat kunining egasidir. Sengagina ibodat qilamiz va Sendangina yordam so‘raymiz. Bizni to‘g‘ri yo‘lga hidoyat qilgin — O‘zing ne’mat bergan zotlarning yo‘liga boshlagin.",
      "Tafakkur va tafsir: Sura insonni avvalo yaratuvchi Zotni tanishga, Uning cheksiz rahmatiga suyanishga va hayotning har bir jabhasida adolat hamda hidoyat — Sirotul Mustaqimni tanlashga chorlaydi. Qalb xotirjamligi Allohga bo‘lgan ishonchdan boshlanadi."
    ],
    quote: "“Sengagina ibodat qilamiz va Sendangina yordam so‘raymiz.” — Al-Fotiha, 5-oyat"
  },
  {
    chapter: "II bo‘lim: Al-Baqara (1–5-oyatlar)",
    heading: "Hidoyat kitobining fazilati va taqvo sifatlari",
    arabic: "الم ۝ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ ۝ الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ",
    paragraphs: [
      "Qur’oni Karimning eng uzun surasi bo‘lgan Al-Baqara insoniyat uchun mustahkam ma’naviy dasturdir. Sura ilk oyatlaridanoq ushbu Kalomda zarracha shubha yo‘qligini va u taqvodor qalblar uchun ravshan nur ekanini bayon etadi.",
      "O‘zbekcha ma’nosi: Alif, Lom, Mim. Bu Kitobda hech shubha yo‘q, u taqvodorlar uchun hidoyatdir. Ular g‘aybga iymon keltiradigan, namozni mukammal ado etadigan va Biz ularga rizq qilib bergan narsalardan ehson qiladigan zotlardir.",
      "Ma’naviy saboq: Haqiqiy ma’rifat egasi nafaqat ilm oladi, balki o‘zgalarga manfaat yetkazadi, saxiylik bilan jamiyatga nur taratadi va halol-pok hayot kechiradi. Taqvo — inson qalbining eng pokiza qalqonidir."
    ],
    quote: "“Bu Kitobda shubha yo‘q — u taqvodorlar uchun hidoyatdir.” — Al-Baqara, 2-oyat"
  },
  {
    chapter: "III bo‘lim: Oyatal Kursiy",
    heading: "Al-Baqara surasi, 255-oyat — Oyatal Kursiy",
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ",
    paragraphs: [
      "Qur’oni Karimdagi eng ulug‘ oyat sifatida mashhur bo‘lgan Oyatal Kursiy Alloh taoloning abadiy tirikligi, qudrati va butun koinotni muttasil boshqarib turishini betakror balog‘at bilan tasvirlaydi.",
      "O‘zbekcha ma’nosi: Alloh — Undan o‘zga iloh yo‘qdir. U tirik va barchani tutib turuvchidir. Uni na mudroq, na uyqu olur. Osmonlar va yerdagi barcha narsa Unikidir. Uning huzurida O‘zining iznisiz kim ham shafoat qila olardi?! Uning ilmidan U xohlaganidan boshqa hech narsani egallay olmaslar. Uning Kursisi osmonlar va yerdan kengdir.",
      "Hikmat: Ushbu oyatni tushunib o‘qigan inson koinotning naqadar buyuk tartib va hikmat asosida yaratilganini anglaydi, qalbidagi barcha qo‘rquv va tashvishlar o‘rnini ilohiy xotirjamlik egallaydi."
    ],
    quote: "“Uning ilmidan faqat O‘zi xohlagan narsanigina bilurlar.” — Al-Baqara, 255-oyat"
  },
  {
    chapter: "IV bo‘lim: Amanar-Rasulu (285–286-oyatlar)",
    heading: "Toqatdan tashqari yuk yuklanmasligi va duo",
    arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اکْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا",
    paragraphs: [
      "Al-Baqara surasining yakunlovchi ikki oyati islom ummatiga berilgan ulkan marhamat va taskin manbaidir. Unda bandaning mas’uliyati va Yaratganning cheksiz rahmati o‘zaro uyg‘un holda bayon qilinadi.",
      "O‘zbekcha ma’nosi: Alloh hech bir jonga toqatidan tashqari narsani yuklamas. Har kimning qilgan yaxshiligi o‘z foydasiga, yomonligi esa o‘z zararigadir. Ey Parvardigorimiz, agar unutsak yoki xato qilsak, bizni jazolama. Bizga toqatimiz yetmaydigan og‘ir yukni yuklama. Bizni afv et, mag‘firat qil va rahm ayla.",
      "Tafsiriy xulosa: Inson hayot sinovlariga duch kelganda umidsizlikka tushmasligi kerak; zero har bir sinov insonning imkoniyati doirasida beriladi va samimiy duo bilan yengillashadi."
    ],
    quote: "“Alloh hech bir jonga toqatidan tashqari narsani yuklamas.” — Al-Baqara, 286-oyat"
  },
  {
    chapter: "V bo‘lim: Yosin surasi",
    heading: "Qur’onning qalbi — Yosin surasidan oyatlar",
    arabic: "يس ۝ وَالْقُرْآنِ الْحَكِيمِ ۝ إِنَّكَ لَمِنَ الْمُرْسَلِينَ ۝ عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ ۝ تَنزِيلَ الْعَزِيزِ الرَّحِيمِ",
    paragraphs: [
      "Payg‘ambarimiz Muhammad sollallohu alayhi vasallam tomonlaridan ‘Qur’onning qalbi’ deb ta’riflangan Yosin surasi tavhid, payg‘ambarlik, tabiatdagi mo‘jizalar va oxirat hayoti haqida teran fikr yuritishga undaydi.",
      "O‘zbekcha ma’nosi: Yosin. Hikmatli Qur’onga qasamki, albatta, sen to‘g‘ri yo‘ldagi payg‘ambarlardansan. Bu Qur’on qudratli va rahmli Zot tomonidan nozil qilingandir. Qurib qolgan yer ular uchun bir alomatdir: Biz uni tiriltirdik va undan don-dun chiqardik. Kecha va kunduz ham bir alomatdir — hammasi o‘z falakida suzib yuradi.",
      "Tafakkur: Sura insonni atrofdagi tabiat mo‘jizalariga — quyosh va oyning aniq hisob-kitob bilan harakatlanishiga, o‘lik yerga jon kirishiga ibrat ko‘zi bilan qarashga da’vat etadi."
    ],
    quote: "“Quyosh ham o‘z qarorgohi sari joriy bo‘lur. Bu qudratli va biluvchi Zotning o‘lchovidir.” — Yosin, 38-oyat"
  },
  {
    chapter: "VI bo‘lim: Ar-Rahmon surasi",
    heading: "Ilohiy ne’matlar va shukronalik tarannumi",
    arabic: "الرَّحْمَٰنُ ۝ عَلَّمَ الْقُرْآنَ ۝ خَلَقَ الْإِنسَانَ ۝ عَلَّمَهُ الْبَيَانَ ۝ فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
    paragraphs: [
      "‘Qur’on kelini’ nomi bilan mashhur bo‘lgan Ar-Rahmon surasi o‘zining musiqiy ohangi, balog‘ati va takrorlanuvchi hayratomuz xitobi bilan qalblarni larzaga soladi.",
      "O‘zbekcha ma’nosi: Mehribon Alloh Qur’onni ta’lim berdi. Insonni yaratdi. Unga bayonni — nutq va tafakkur ne’matini o‘rgatdi. Quyosh va oy aniq hisob bilan yuradi. O‘simliklar va daraxtlar sajda qilurlar. Bas, Parvardigoringizning qaysi ne’matlarini yolg‘onga chiqarasiz?!",
      "Ma’rifiy mazmun: Sura insoniyatga berilgan eng birinchi ne’mat — ilm, nutq va tafakkur ekanini eslatadi. Shukronalik nafaqat tilda, balki ne’matlarni ezgulik yo‘lida sarflashda namoyon bo‘ladi."
    ],
    quote: "“Yaxshilikning mukofoti faqat yaxshilikdir.” — Ar-Rahmon, 60-oyat"
  },
  {
    chapter: "VII bo‘lim: Al-Mulk surasi",
    heading: "Koinot saltanati va hayot hikmati",
    arabic: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۝ الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا",
    paragraphs: [
      "Al-Mulk (Taborak) surasi osmonlarning nuqsonsiz yaratilishini, hayot va o‘limning asl falsafasini ochib beradi. Sura insonni ko‘p amal emas, balki eng go‘zal va sifatli amal qilishga undaydi.",
      "O‘zbekcha ma’nosi: Qo‘lida barcha mulk bo‘lgan Zot barakotli va buyukdir. U hamma narsaga qodirdir. U sizlardan qay biringiz chiroyliroq amal qilishini sinash uchun o‘lim va hayotni yaratgan Zotdir. U yetti osmonni ustma-ust qilib yaratdi — Mehribon Zotning yaratishida biror tafovut va nuqson ko‘rmaysan.",
      "Tafsir: Sura ilm ahllariga koinotni tadqiq etish uchun ilhom beradi: inson osmonga qayta-qayta nazar solgani sari koinotdagi mukammal uyg‘unlikdan hayratlanadi."
    ],
    quote: "“Sizlardan qay biringiz chiroyliroq amal qilishini sinash uchun hayotni yaratdi.” — Al-Mulk, 2-oyat"
  },
  {
    chapter: "VIII bo‘lim: Al-Kahf surasidan saboqlar",
    heading: "Yoshlar matonati, ilm izlash va kamtarlik",
    arabic: "إِنَّهُمْ فِتْيَةٌ آمَنُوا بِرَبِّهِمْ وَزِدْنَاهُمْ هُدًى ۝ وَقُلِ الْحَقُّ مِن رَّبِّكُمْ",
    paragraphs: [
      "Juma kunlari o‘qilishi sunnat bo‘lgan Al-Kahf surasi to‘rtta ulkan qissani — G‘or sohiblari, ikki bog‘ egasi, Muso alayhissalom va Xizr qissasi hamda Zulqarnayn hikoyasini o‘z ichiga oladi.",
      "O‘zbekcha ma’nosi: Haqiqatan, ular Parvardigorlariga iymon keltirgan yigitlar edilar va Biz ularning hidoyatini ziyoda qildik. Aytgin: Haqiqat Parvardigoringiz tomonidandir. Agar Parvardigorimning so‘zlarini yozish uchun dengiz siyoh bo‘lsa, boshqa dengizni yordamga keltirsak ham, Allohning kalimalari tugashidan oldin dengiz tugab qolar edi.",
      "Hikmat: Muso alayhissalomning ilm izlab yo‘lga chiqishi har bir inson umrining oxirigacha ilm o‘rganishda kamtar bo‘lishi kerakligini o‘rgatadi. Boylik va hokimiyat sinovidan esa faqat adolat va shukr bilan o‘tish mumkin."
    ],
    quote: "“Haqiqat Parvardigoringiz tomonidandir.” — Al-Kahf, 29-oyat"
  },
  {
    chapter: "IX bo‘lim: Al-Ixlos, Al-Falaq va An-Nos",
    heading: "Tavhid javohirlari va ilohiy panoh suralari",
    arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    paragraphs: [
      "Qur’oni Karimning so‘nggi uch surasi — Al-Ixlos, Al-Falaq va An-Nos suralari inson e’tiqodini poklovchi va qalbni har xil yomonlik hamda hasaddan himoyalovchi muborak panohdir.",
      "O‘zbekcha ma’nosi: Aytgin: U Alloh yagonadir. Alloh behojat va hamma Unga muhtojdir. U tug‘magan va tug‘ilmagandir. Va Unga hech kim teng emasdir. Tong Parvardigoridan yaratgan narsalarning yomonligidan, hasadchining hasadidan hamda insonlarning Parvardigoridan qalblarga vasvasa soluvchining yomonligidan panoh so‘rayman.",
      "Ma’naviy tarbiya: Har tong va har oqshom ushbu uch surani o‘qish ruhiy poklikni saqlashga, qalbni g‘azab va hasaddan asrashga xizmat qiladi."
    ],
    quote: "“Aytgin: U Alloh yagonadir.” — Al-Ixlos, 1-oyat"
  },
  {
    chapter: "X bo‘lim: Al-Asr va Qur’on mutolaasi odobi",
    heading: "Vaqt qadri, sabr va ma’naviy kamolot",
    arabic: "وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
    paragraphs: [
      "Imom Shofe’iy hazratlari ‘Agar odamlar faqat shu Al-Asr surasi haqida tafakkur qilganlarida ham kifoya qilar edi’ degan muborak so‘zlarni aytganlar. Chunki bu qisqa sura inson najotining to‘rt asosiy ustunini ko‘rsatadi.",
      "O‘zbekcha ma’nosi: Asrga (vaqtga) qasamki, albatta inson ziyon-baxtsizlik ichidadir. Magar iymon keltirgan, solih amallar qilgan, bir-birlarini haqiqatga chaqirgan va bir-birlarini sabrga undagan zotlar bundan mustasnodirlar.",
      "Xotima: Qur’oni Karimni mutolaa qilish — qalb bilan suhbat qurish demakdir. Har bir oyatni shoshilmasdan, ma’nosini anglab, hayotga tatbiq etish niyati bilan o‘qigan inson ikki dunyo saodatiga erishadi."
    ],
    quote: "“Bir-birlarini haqiqatga va sabrga chaqirganlar najot topurlar.” — Al-Asr, 3-oyat"
  }
];

/* --------------------------------------------------------------------------
   MASHHUR ASARLAR UCHUN MAXSUS YOZILGAN TO'LIQ BOBLAR
   -------------------------------------------------------------------------- */
const CUSTOM_BOOK_PAGES = {
  21: [ // O'tkan kunlar
    {
      chapter: "I bob: Marg‘ilon karvonsaroyidagi uchrashuv",
      heading: "Toshkentlik savdogar yigit — Otabek",
      paragraphs: [
        "1264-inchi hijriy, dalv oyining o‘n yettinchisi, qishki kunlarning biri, quyosh botqan, tevarakdan shom azoni eshitiladir. Marg‘ilonning mashhur karvonsaroylaridan birida chiroqlar yoqilib, savdo-sotiq bilan kelgan musofirlar kechki suhbatga hozirlanar edilar.",
        "Hujralarning birida yoshi yigirma ikki-yigirma uchlarda bo‘lgan, kelishgan, ochiq chehrali va muloyim tabiatli Otabek o‘tirar edi. U Toshkentning obro‘li beklaridan Yusufbek hojining yolg‘iz o‘g‘li bo‘lib, o‘zining halolligi, bilimdonligi va oliyjanob xulqi bilan barcha savdogarlar orasida hurmat qozongan edi.",
        "Karvonsaroy hovlisida Rahmat va Homid singari shahar kishilari bilan kechgan suhbatda el-yurt ahvoli, adolatsiz beklar va xalqning og‘ir turmushi tilga olinadi. Otabekning teran mulohazalari uning zamon dardidan xabardor, ma’rifatparvar yosh ekanini ko‘rsatar edi."
      ],
      quote: "“Tariximizning eng kirlik, qora kunlari — keyingi xon zamonlari...” — Abdulla Qodiriy"
    },
    {
      chapter: "II bob: Chashma bo‘yida Kumushbibi",
      heading: "Ilk nigoh va qalblardagi pok muhabbat",
      paragraphs: [
        "Marg‘ilonning so‘lim bog‘lari orasidan oqib o‘tadigan ariq bo‘yida Otabek tasodifan qutidor Mirzakarimning qizi Kumushbibiga ro‘baro‘ keladi. Qora ko‘zlar, nozik qoshlar va hayo bilan bezangan chehra yigitning yuragida o‘chmas iz qoldiradi.",
        "Mirzakarim qutidor va uning rafiqasi Oftob oyim Otabekning nasl-nasabi hamda odobini bilib, uni kuyovlikka munosib ko‘radilar. Ziyo shohichi vositachiligida sovchilik ishlari bitib, Marg‘ilonda katta to‘y bo‘lib o‘tadi.",
        "To‘ydan keyingi kunlar ikki yosh uchun eng saodatli damlarga aylanadi. Kumushbibining zukko so‘zlari va Otabekning sadoqati o‘zbek adabiyotidagi eng go‘zal ishq dostoniga asos soladi."
      ],
      quote: "“Siz o‘shami?..” — Kumushbibining hayajonli savoli"
    },
    {
      chapter: "III bob: Fitna va ayriliq sinovlari",
      heading: "Homidning hasadi va qalbaki taloq xati",
      paragraphs: [
        "Biroq baxtli kunlarga Homidning qora niyati soya soladi. Kumushga yetisha olmagan Homid qabih hiyla o‘ylab topib, Otabek nomidan soxta taloq xati yozdiradi va Toshkentdagi ota-ona — Yusufbek hoji bilan O‘zbek oyimni ham chalg‘ituvchi mish-mishlar tarqatadi.",
        "O‘zbek oyimning qistovi bilan Otabek Toshkentda Zaynabga uylanishga majbur bo‘ladi. Bu holat Otabekning ko‘nglini pora-pora qilsa-da, ota-onaga hurmat va zamonaning qattiq urf-odatlari uni og‘ir iztirob ichida qoldiradi.",
        "Haqiqatni izlab Marg‘ilonga yashirincha kelgan Otabek qutidorning bog‘ida kechgan tungi uchrashuvda Homid va uning sheriklari fitnasini fosh etishga kirishadi."
      ],
      quote: "“Chin muhabbat hech qachon fitna oldida bosh egmaydi.”"
    },
    {
      chapter: "IV bob: Adolat qaror topishi va fojiali yakun",
      heading: "Toshkentda Kumush va Zaynab taqdiri",
      paragraphs: [
        "Fitna fosh bo‘lgach, Mirzakarim qutidor haqiqatni bilib, Otabekni yana bag‘riga bosadi. Kumushbibi Toshkentga, Yusufbek hojining xonadoniga kelin bo‘lib tushadi. Yusufbek hoji kelinining aqlli va fazilatli ekanini ko‘rib quvonadi.",
        "Ammo bir uyda ikki kundoshning yashashi og‘ir ruhiy ziddiyatlarni keltirib chiqaradi. Zaynabning onasi va ayrim kishilarning gij-gijlashi natijasida fojea yuz beradi — Kumushbibi zaharlanib, o‘g‘li Yodgorbekni qoldirib hayotdan ko‘z yumadi.",
        "Yusufbek hoji bu musibatdan qattiq ezilib, o‘g‘liga dalda beradi. Otabek esa Vatan ozodligi va adolat yo‘lidagi janglarda halok bo‘lib, o‘zining pok nomi hamda sadoqatini tarix sahifalariga muhrlaydi."
      ],
      quote: "“Moziyga qaytib ish ko‘rish xayrlik, deydilar.” — Abdulla Qodiriy"
    }
  ],
  43: [ // Alkimyogar
    {
      chapter: "I bob: Andalusiyalik cho‘ponning tushi",
      heading: "Santiyago va shaxsiy taqdir chorlovi",
      paragraphs: [
        "Andalusiya adirlarida qo‘y boqib yurgan yosh cho‘pon Santiyago har gal eski xaroba cherkov hovlisida bir xil tush ko‘rar edi: tushida bir bola uni Misr ehromlari yoniga boshlab borar va u yerda yashirilgan xazinani ko‘rsatar edi.",
        "Tarifa shahridagi folbin kampir tushning rostligini aytib, xazinaning o‘ndan birini so‘raydi. Ko‘p o‘tmay maydonda keksa donishmand — Salim shohi Melxisedek paydo bo‘lib, yigitga ‘Shaxsiy Taqdir’ (O‘z yo‘ling) tushunchasini tushuntiradi.",
        "Keksa shoh Santiyagoga oq va qora tosh — Urim va Tummimni berib, ‘Agar sen biror narsani chin dildan istasang, butun koinot sening istaging amalga oshishi uchun hamkorlik qiladi’, deya ruhlantiradi."
      ],
      quote: "“Biror narsani chin dildan istasang, butun koinot senga yordamga shoshiladi.”"
    },
    {
      chapter: "II bob: Billur do‘konidagi saboqlar",
      heading: "Tanjer ko‘chalarida sinov va matonat",
      paragraphs: [
        "Qo‘ylarini sotib Afrikaga — Tanjer portiga o‘tgan Santiyago bir firibgarga aldanib, bor pulidan ayriladi. Begona yurtda, tilini bilmaydigan shaharda u tushkunlikka tushmay, tepalikdagi billur idishlar do‘konida ishlay boshlaydi.",
        "Yigitning yangicha g‘oyalari — billur idishlarda issiq yalpizli choy sotish taklifi kichkina do‘konni shaharning eng gavjum maskaniga aylantiradi. Bir yil ichida Santiyago uyiga qaytib, yana cho‘pon bo‘lishga yetarli mablag‘ to‘playdi.",
        "Ammo billur do‘koni xo‘jayinining Makkaga borish orzusini hamon kechiktirayotganini ko‘rib, Santiyago orzularni kechiktirish xavfli ekanini anglaydi va yana Misr ehromlari sari karvonga qo‘shiladi."
      ],
      quote: "“Insonning qo‘rquvi — orzularini ro‘yobga chiqarish yo‘lidagi eng katta to‘siqdir.”"
    },
    {
      chapter: "III bob: Vohadagi uchrashuv va Alkimyogar",
      heading: "Fotima muhabbati va Koinot Qalbi",
      paragraphs: [
        "Sahro karvonida ingliz sayyohi bilan do‘stlashgan Santiyago Al-Fayyum vohasiga yetib keladi. U yerda quduq boshida Fotimani uchratib, chin muhabbat insonni o‘z yo‘lidan to‘smasligini, aksincha qanot berishini tushunadi.",
        "Vohada qirg‘iy qushlar parvozidan yaqinlashayotgan bosqinni oldindan sezgan yigit qabila oqsoqollarini ogohlantiradi va vohani qutqaradi. Shundan so‘ng u haqiqiy Alkimyogarga shogird tushadi.",
        "Alkimyogar Santiyagoga metallarni oltinga aylantirish siri aslida inson qalbining poklanishi va ‘Koinot Qalbi’ tilini anglashda ekanini o‘rgatadi. Shamol va quyosh bilan suhbatlashgan yigit o‘z ichki kuchini kashf etadi."
      ],
      quote: "“Qayerda xazinang bo‘lsa, yuraging ham o‘sha yerda bo‘ladi.”"
    },
    {
      chapter: "IV bob: Ehromlar etagidagi haqiqat",
      heading: "Xazina va uyga qaytish hikmati",
      paragraphs: [
        "Nihoyat, Santiyago Misr ehromlari qarshisida tiz cho‘kib yerni qaza boshlaydi. Biroq qaroqchilar hujumiga uchrab, ularga o‘z tushini so‘zlab berishga majbur bo‘ladi. Qaroqchilar boshlig‘i kulib, o‘zi ham Ispaniyadagi eski cherkovdagi chinor tagida xazina borligi haqida tush ko‘rganini, lekin bunday tushlarga ishonmasligini aytadi.",
        "Shu lahzada Santiyago tabassum qiladi: uning haqiqiy xazinasi boshidanoq o‘z vatanida — o‘sha xaroba cherkov ostida ekan! Lekin agar u bu uzoq va mashaqqatli safarga chiqmaganida, na Fotimani topar, na Koinot tilini o‘rganar, na haqiqiy xazinaning qadriga yetar edi.",
        "Andalusiyaga qaytgan yigit chinor ildizlari ostidan oltin sandiqni topadi va ko‘nglida bir haqiqat charaqlaydi: hayotning asl go‘zalligi — o‘z orzusi ortidan dadil qadam tashlashdadir."
      ],
      quote: "“Har bir orzu — yurilgan yo‘lning o‘zida kamol topadi.” — Paulo Koelo"
    }
  ],
  45: [ // 1984
    {
      chapter: "I bob: Okeaniya va Katta Og‘a nazorati",
      heading: "Uinston Smitning yashirin kundaligi",
      paragraphs: [
        "Aprel oyining sovuq va shamolli kuni, soatlar o‘n uchni urayotgan edi. London — Okeaniya davlatining Birinchi Uchish Maydoni deb ataluvchi xarob shaharchasida Uinston Smit lift ishlamagani uchun yettinchi qavatga piyoda ko‘tarilar edi. Har bir maydonchada ulkan plakatdan ‘Katta Og‘a seni kuzatib turibdi’ degan yozuv boqardi.",
        "Haqiqat vazirligida ishlaydigan Uinstonning vazifasi — o‘tmishdagi gazeta maqolalarini Partiyaning bugungi siyosatiga moslab qayta yozish, ya’ni tarixni uzluksiz o‘zgartirib borish edi. Kvartirasidagi teleekran ham ko‘rar, ham eshitar, har bir harakatni nazorat qilardi.",
        "Shunday tahlikali muhitda Uinston teleekran ko‘rmaydigan burchakda o‘tirib, qog‘ozga o‘z fikrlarini yoza boshlaydi: ‘Men — fikrlayapman, demak, men hali tirikman’."
      ],
      quote: "“Kim o‘tmishni boshqarsa, u kelajakni ham boshqaradi; kim bugunni boshqarsa, o‘tmishni ham boshqaradi.”"
    },
    {
      chapter: "II bob: Yangi til va Ikkifikrlash",
      heading: "Haqiqatni so‘zlar orqali toraytirish",
      paragraphs: [
        "Okeaniyada Partiya ‘Yangi til’ (Newspeak) lug‘atini yaratmoqda edi. Maqsad — tildan ortiqcha so‘zlarni olib tashlab, odamlarning norozilik yoki erkinlik haqida fikrlash imkoniyatini butunlay yo‘qotish edi. So‘z yo‘q joyda tushuncha ham so‘nadi.",
        "‘Ikkifikrlash’ (Doublethink) esa bir vaqtning o‘zida ikki qarama-qarshi e’tiqodni ongda saqlab, har ikkalasiga chin dildan ishonish qobiliyati edi: ‘Urush — bu tinchlik’, ‘Erkinlik — bu qullik’, ‘Bilimsizlik — bu kuch’.",
        "Uinston esa ko‘nglining tubida oddiy haqiqatni asrab qolishga urinadi: ‘Ikki qo‘shuv ikki — to‘rtga tengdir. Ozodlik — ikki karra ikki to‘rt ekanini erkin ayta olishdir’."
      ],
      quote: "“Ozodlik — bu ikki karra ikki to‘rt ekanini aytish huquqidir.” — Jorj Oruell"
    },
    {
      chapter: "III bob: Juliya va yashirin isyon",
      heading: "Qatag‘on ostidagi muhabbat va umid",
      paragraphs: [
        "Bir kuni Uinston Haqiqat vazirligi yo‘lagida qora sochli yosh ayol — Juliyadan kichik qog‘ozcha oladi. Unda bor-yo‘g‘i uch so‘z yozilgan edi: ‘Men seni sevaman’. Totalitar tizimda muhabbat va samimiy tuyg‘ular ham jinoyat sanalar edi.",
        "Ular shahar tashqarisidagi yam-yashil o‘rmonda va janob Charrington do‘konining yuqori qavatidagi ko‘hna xonada uchrasha boshlaydilar. Eski shisha press-papye va devordagi gravyura ular uchun yo‘qotilgan insoniy o‘tmishning ramziga aylanadi.",
        "So‘ngra Uinston yuqori lavozimli O‘Brayenning uyiga borib, go‘yoki yashirin ‘Birodarlik’ tashkilotiga qo‘shiladi va Emmanuyel Goldshteynning taqiqlangan kitobini qo‘lga kiritadi."
      ],
      quote: "“Ular sizning tanangizga kirishi mumkin, ammo qalbingizga kira olmaydi.”"
    },
    {
      chapter: "IV bob: 101-xona va abadiy ogohlantirish",
      heading: "Fikr politsiyasi qarshisida inson irodasi",
      paragraphs: [
        "Janob Charrington do‘konidagi yashirin xonaga Fikr politsiyasi bostirib kiradi — Charringtonning o‘zi ham ayg‘oqchi bo‘lib chiqadi. Uinston va Juliya Sevgi vazirligi deb ataluvchi dahshatli zindonga tashlanadi.",
        "O‘Brayen Uinstonni nafaqat jismonan, balki ruhan sindirishga kirishadi: ‘Bizning maqsadimiz — itoat emas, sizning bizni chin dildan sevishingiz’. Eng og‘ir sinov — 101-xonada har bir inson o‘zining eng dahshatli qo‘rquvi bilan yuzma-yuz keladi.",
        "Jorj Oruellning ushbu shoh asari insoniyat uchun mangulikka tatigulik ogohlantirishdir: haqiqat, so‘z erkinligi, xotira va vijdon himoya qilinmasa, eng oddiy insoniy qadriyatlar ham boy berilishi mumkin."
      ],
      quote: "“Hushyor bo‘ling — haqiqatni unutgan jamiyat o‘z erkinligini yo‘qotadi.”"
    }
  ],
  89: [ // Atom odatlar
    {
      chapter: "I bob: Bir foizlik o‘sishning mo‘jizaviy kuchi",
      heading: "Kichik odatlar nega ulkan natija beradi?",
      paragraphs: [
        "Odamlar ko‘pincha katta muvaffaqiyat uchun keskin va ulkan o‘zgarish qilish shart deb o‘ylaydilar. Holbuki, har kuni atigi 1 foizga yaxshilanish yil oxirida sizni avvalgi holatingizdan 37 barobar kuchliroq qiladi.",
        "Jeyms Klir Britaniya velosport jamoasi misolini keltiradi: murabbiy Deyv Breylsford velosiped egaridan tortib sportchilarning uyqu yostig‘igacha bo‘lgan yuzlab mayda detallarni 1 foizga yaxshilash orqali jamoani olimpiada chempioniga aylantirdi.",
        "Natijalaringiz — bu odatlaringizning kechiktirilgan o‘lchovidir. Boylik moliyaviy odatlaringizning, bilim esa o‘qish odatlaringizning mevasidir."
      ],
      quote: "“Siz maqsadlaringiz darajasiga ko‘tarilmaysiz, balki tizimlaringiz darajasiga tushasiz.”"
    },
    {
      chapter: "II bob: Shaxsiyatga asoslangan odatlar",
      heading: "‘Men shunday insonman’ tamoyili",
      paragraphs: [
        "Odatlarni o‘zgartirishning uch qatlami bor: natijalar, jarayonlar va shaxsiyat. Ko‘pchilik ‘Men 20 ta kitob o‘qiyman’ deb natijadan boshlaydi. Haqiqiy barqaror o‘zgarish esa shaxsiyatdan boshlanadi: ‘Men kitobxon insonman’.",
        "Har bir harakat — o‘zingiz bo‘lishni istagan inson uchun bergan bir ovozdir. Bir bet kitob o‘qishingiz — men kitobxonman degan ovoz, o‘n daqiqa yugurishingiz — men sog‘lom insonman degan tasdiqdir.",
        "Sizning odatlaringiz shaxsiyatingizni shakllantiradi, shaxsiyatingiz esa odatlaringizni mustahkamlaydi."
      ],
      quote: "“Har bir kichik harakat — kelajakdagi o‘zingiz uchun berilgan bir ovozdir.”"
    },
    {
      chapter: "III bob: Xulq-atvor o‘zgarishining 4 qonuni",
      heading: "Ishora, Istak, Harakat va Mukofot",
      paragraphs: [
        "Har bir odat to‘rt bosqichli zanjirdan iborat: Ishora (Cue), Istak (Craving), Harakat (Response) va Mukofot (Reward). Yaxshi odatni shakllantirish uchun uni: 1) Ko‘rinadigan qiling; 2) Jozibali qiling; 3) Oson qiling; 4) Qoniqarli qiling.",
        "Masalan, kitob o‘qishni odat qilmoqchi bo‘lsangiz, kitobni yostig‘ingiz ustiga qo‘ying (ko‘rinadigan), ikki daqiqa qoidasini qo‘llang — avval atigi ikki bet o‘qing (oson), va o‘qilgan kunlarni kalendarga belgilab boring (qoniqarli).",
        "Yomon odatdan qutulish uchun esa aksincha yo‘l tuting: ishorasini ko‘zdan yashiring, uni qiyinlashtiring va qoniqarsiz holga keltiring."
      ],
      quote: "“Atrof-muhit ko‘rinmas qo‘l kabi inson xulqini boshqaradi.” — Jeyms Klir"
    },
    {
      chapter: "IV bob: Ikki daqiqa qoidasi va uzluksiz zanjir",
      heading: "Hech qachon ikki marta ketma-ket qoldirmang",
      paragraphs: [
        "Yangi odatni boshlashda eng katta xato — haddan tashqari katta vazifa qo‘yishdir. ‘Ikki daqiqa qoidasi’ga ko‘ra, har qanday odatni boshlash ikki daqiqadan oshmasligi kerak. Avval odatni tirik saqlash kerak, keyin uni mukammallashtirish mumkin.",
        "Hayotda kasallik yoki safar tufayli bir kunni o‘tkazib yuborish tabiiy. Ammo oltin qoida shuki: ‘Hech qachon ikki kun ketma-ket qoldirmang’. Bir kunlik tanaffus — tasodif, ikki kunlik tanaffus esa yangi yomon odatning boshlanishidir.",
        "Kichik qadamlar sabr va izchillik bilan birlashganda, inson hayotida mislsiz o‘zgarishlarga olib keladi."
      ],
      quote: "“Mukammallik emas, izchillik g‘alaba keltiradi.”"
    }
  ]
};

/* --------------------------------------------------------------------------
   116 TA KITOBDAN IBORAT TO'LIQ MA'LUMOTLAR BAZASI
   (Har bir kitob uchun asl verified URL muqova, janr, yil, mavzu va boblar)
   -------------------------------------------------------------------------- */
const BOOKS_DATA = [
  // ======================== 1. DINIY-MA'RIFIY (20 ta) ========================
  {
    id: 1,
    title: "Qur’oni Karim (Ma’nolari tarjimasi)",
    author: "Ilohiy Kalom",
    category: "Diniy-ma’rifiy",
    year: "VII asr",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Fols_362b-363a_of_the_Single-Volume_Qur%27an_attributed_to_Ahmed_Karahisari._The_Nasser_D._Khalili_Collection_of_Islamic_Art%2C_QUR_420.jpg/500px-Fols_362b-363a_of_the_Single-Volume_Qur%27an_attributed_to_Ahmed_Karahisari._The_Nasser_D._Khalili_Collection_of_Islamic_Art%2C_QUR_420.jpg",
    desc: "Butun olamlarning eng buyuk, eng go‘zal va abadiy mo‘jiza bo‘lmish Kalomulloh — Qur’oni Karim. Insoniyatni zulmatdan nurga, jaholatdan ma’rifatga boshlovchi ilohiy hidoyat manbai.",
    quote: "“Albatta, zikr ila qalblar orom olur.” — Ra’d surasi, 28-oyat",
    isQuran: true,
    chapters: []
  },
  {
    id: 2,
    title: "Tafsiri Hilol",
    author: "Shayx Muhammad Sodiq Muhammad Yusuf",
    category: "Diniy-ma’rifiy",
    year: "1992–2005",
    cover: "https://covers.openlibrary.org/b/id/9527736-L.jpg?default=false",
    desc: "Qur’oni Karim oyatlarining zamonaviy o‘zbek tilidagi mo‘tabar tafsiri, tarixiy nozil bo‘lish sabablari va ilmiy-ma’rifiy sharhlari.",
    quote: "“Qur’onni anglash — hayotning asl ma’nosini anglash demakdir.”",
    chapters: ["Tafsir ilmi asoslari", "Al-Fotiha va Baqara hikmatlari", "Axloq va odob oyatlari", "Oilaviy va ijtimoiy masalalar", "Ilm va tafakkurga da’vat", "Xulosa va ma’naviy dastur"]
  },
  {
    id: 3,
    title: "Hadis va Hayot",
    author: "Shayx Muhammad Sodiq Muhammad Yusuf",
    category: "Diniy-ma’rifiy",
    year: "2003–2013",
    cover: "https://covers.openlibrary.org/b/id/8275431-L.jpg?default=false",
    desc: "Nabaviy hadislarning hayotiy sharhi: iymon, ilm, ibodat, go‘zal axloq, oila va jamiyatdagi burchlarni yorituvchi ko‘p jildlik ma’rifiy asar.",
    quote: "“Sizlarning eng yaxshilaringiz — xulqi go‘zal bo‘lganlaringizdir.”",
    chapters: ["Muqaddima va niyat pokligi", "Iymon va Islom ruknlari", "Ilm olish fazilati", "Ota-ona va qo‘shni haqqi", "Halol mehnat va baraka", "Go‘zal xulq — saodat kaliti"]
  },
  {
    id: 4,
    title: "Sahihi Buxoriy (Al-Jome as-Sahih)",
    author: "Imom Ismoil al-Buxoriy",
    category: "Diniy-ma’rifiy",
    year: "IX asr",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Sahih_Al-Bukhari_in_English.png/500px-Sahih_Al-Bukhari_in_English.png",
    desc: "Islom olamida Qur’oni Karimdan keyingi eng sahih manba sanalgan buyuk vatandoshimiz Imom Buxoriyning muborak hadislar to‘plami.",
    quote: "“Barcha amallar niyatga qarab baholanur.”",
    chapters: ["Vahiyning boshlanishi", "Iymon kitobi", "Ilm va ulamolar maqomi", "Yaxshilik va silai rahm", "Zuhd va taqvo bobidan", "Duolar va zikrlar"]
  },
  {
    id: 5,
    title: "Al-Adab al-Mufrad",
    author: "Imom Ismoil al-Buxoriy",
    category: "Diniy-ma’rifiy",
    year: "IX asr",
    cover: "https://covers.openlibrary.org/b/id/10678198-L.jpg?default=false",
    desc: "Islomiy odob-axloq, ota-onaga hurmat, rahmdillik, mehmondo‘stlik va insoniy munosabatlarga bag‘ishlangan nodir hadislar majmuasi.",
    quote: "“Kichiklarga rahm qilmagan va kattalarni hurmatlamagan bizdan emas.”",
    chapters: ["Ota-onaga yaxshilik qilish", "Qarindoshlik rishtalari", "Qo‘shnichilik odobi", "Yetimlar va muhtojlarga ko‘mak", "Shirin so‘z va tabassum", "Kamtarlik va halimlik"]
  },
  {
    id: 6,
    title: "Riyozus-solihin (Solihlar bog‘i)",
    author: "Imom Muhyiddin an-Navaviy",
    category: "Diniy-ma’rifiy",
    year: "XIII asr",
    cover: "https://covers.openlibrary.org/b/id/11365010-L.jpg?default=false",
    desc: "Qalbni tarbiyalovchi, ixlos, tavba, sabr, shukr va rostgo‘ylikni o‘rgatuvchi eng mashhur axloqiy-ma’rifiy hadislar kitobi.",
    quote: "“Rostgo‘ylik ezgulikka, ezgulik esa jannatga boshlaydi.”",
    chapters: ["Ixlos va halol niyat", "Tavba va qalb uyg‘onishi", "Sabr va matonat maktabi", "Rostgo‘ylik va omonatdorlik", "Yaxshilikka chaqirish odobi", "Zikr va shukrning samarasi"]
  },
  {
    id: 7,
    title: "Ihyou ulumid-din",
    author: "Imom Abu Homid al-G‘azzoliy",
    category: "Diniy-ma’rifiy",
    year: "XI asr",
    cover: "https://covers.openlibrary.org/b/id/4207981-L.jpg?default=false",
    desc: "Din ilmlarini jonlantirishga bag‘ishlangan buyuk qomusiy asar: ibodat sirlari, qalb kasalliklari va najotga eltuvchi fazilatlar.",
    quote: "“Ilmning asli — qalbni poklash va Allohni tanishdir.”",
    chapters: ["Ilm va aql sharafi", "Ibodatlarning botiniy sirlari", "Turmush va halol kasb odobi", "Til va g‘azabni tiyish", "Kibr va riyodan poklanish", "Muhabbat va rizo maqomi"]
  },
  {
    id: 8,
    title: "Kimyoi saodat",
    author: "Imom Abu Homid al-G‘azzoliy",
    category: "Diniy-ma’rifiy",
    year: "1105",
    cover: "https://covers.openlibrary.org/b/id/1450704-L.jpg?default=false",
    desc: "O‘zlikni anglash, Yaratganni tanish, dunyo va oxirat mohiyatini tushunish orqali abadiy baxt-saodatga erishish yo‘riqnomasi.",
    quote: "“O‘z nafsini tanigan kishi Parvardigorini taniydi.”",
    chapters: ["O‘zlikni anglash kimyosi", "Qalb va ruh haqiqati", "Dunyo hayotining ma’nosi", "Do‘stlik va suhbat odobi", "Nafs tarbiyasi", "Saodat manziliga yetish"]
  },
  {
    id: 9,
    title: "Masnaviyi ma’naviy",
    author: "Jaloliddin Rumiy",
    category: "Diniy-ma’rifiy",
    year: "XIII asr",
    cover: "https://covers.openlibrary.org/b/id/4016131-L.jpg?default=false",
    desc: "Sharq tasavvuf adabiyotining shoh asari — nay nolasi, ilohiy ishq, hikmatli masallar va insoniy kamolot haqidagi benazir doston.",
    quote: "“Tingla naydan, ne hikoyat aylagay, ayriliqlardan shikoyat aylagay.”",
    chapters: ["Nay nolasi va ayriliq dardi", "Podshoh va kanizak hikoyati", "To‘ti va savdogar masali", "Muso va cho‘pon suhbati", "Ko‘ngil ko‘zining ochilishi", "Ishq — koinotning harakat kuchi"]
  },
  {
    id: 10,
    title: "Fihi ma fih (Ichindagi ichindadur)",
    author: "Jaloliddin Rumiy",
    category: "Diniy-ma’rifiy",
    year: "XIII asr",
    cover: "https://covers.openlibrary.org/b/id/1048846-L.jpg?default=false",
    desc: "Mavlono Rumiyning hayot, ilm, san’at, inson qadri va ruhiy uyg‘onish haqidagi teran falsafiy-irfoniy suhbatlari.",
    quote: "“Sen ko‘zga ko‘ringan jisming emas, balki tafakkuringdan iboratsan.”",
    chapters: ["Olim va amir suhbati", "So‘z va ma’no uyg‘unligi", "Insonning ichki olami", "Haqiqiy erkinlik siri", "Sinovlar va sabr hikmati", "Qalb xotirjamligi"]
  },
  {
    id: 11,
    title: "Devoni Hikmat",
    author: "Xoja Ahmad Yassaviy",
    category: "Diniy-ma’rifiy",
    year: "XII asr",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Mausoleum_of_Khoja_Ahmed_Yasawi_in_Hazrat-e_Turkestan%2C_Kazakhstan.jpg/500px-Mausoleum_of_Khoja_Ahmed_Yasawi_in_Hazrat-e_Turkestan%2C_Kazakhstan.jpg",
    desc: "Turkiy tasavvuf adabiyotining tamal toshi — halollik, kamtarlik, nafsni yengish va elga xizmat qilishni tarannum etuvchi hikmatlar.",
    quote: "“Qayda ko‘rsang ko‘ngli siniq, marham bo‘lgil.”",
    chapters: ["Ilk hikmatlar va iymon nuri", "Ko‘ngli siniqlarga marham bo‘lish", "Dunyo va nafs sinovlari", "Ustoz Arslonbob o‘gitlari", "Sabr va shukr maqomi", "Ma’naviy merosimiz"]
  },
  {
    id: 12,
    title: "Qissasul-anbiyo",
    author: "Nosiruddin Rabg‘uziy",
    category: "Diniy-ma’rifiy",
    year: "1310",
    cover: "https://covers.openlibrary.org/b/id/11207436-L.jpg?default=false",
    desc: "XIV asr o‘zbek nasrining noyob yodgorligi: Odam alayhissalomdan Muhammad alayhissalomgacha bo‘lgan payg‘ambarlar hayotidan ibratli qissalar.",
    quote: "“Har bir qissada aql egalari uchun ulkan ibrat bordir.”",
    chapters: ["Olamning yaratilishi", "Nuh va Ibrohim alayhissalom qissasi", "Yusuf alayhissalom sabri", "Sulaymon hikmati va qushlar tili", "Iso alayhissalom mo‘jizalari", "Oxirzamon payg‘ambari siyratidan"]
  },
  {
    id: 13,
    title: "Qobusnoma",
    author: "Unsurulmaoliy Kaykovus",
    category: "Diniy-ma’rifiy",
    year: "1082",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Beginning_verses_of_the_Zafarnama_from_the_%22Patna_Missal%22_illuminated_Dasam_Granth_Manuscript.jpg/500px-Beginning_verses_of_the_Zafarnama_from_the_%22Patna_Missal%22_illuminated_Dasam_Granth_Manuscript.jpg",
    desc: "Otaning o‘g‘liga yozgan 44 boblik pandnomasi: hunar o‘rganish, so‘z odobi, do‘st tanlash, saxiylik va davlat boshqaruvi san’ati.",
    quote: "“Hunarning eng yaxshisi — shirinsuxanlik va rostgo‘ylikdir.”",
    chapters: ["Ota-onani e’zozlash", "Ilm va hunar fazilati", "So‘zlash odobi va sukut hikmati", "Do‘stlik va sadoqat mezonlari", "Saxiylik va tejamkorlik", "Keksalar va yoshlar odobi"]
  },
  {
    id: 14,
    title: "Baxtiyor oila",
    author: "Shayx Muhammad Sodiq Muhammad Yusuf",
    category: "Diniy-ma’rifiy",
    year: "2012",
    cover: "https://covers.openlibrary.org/b/id/2048282-L.jpg?default=false",
    desc: "Oila qurish odoblari, er-xotinning o‘zaro hurmat va mehr-muhabbati, farzand tarbiyasi va totuv xonadon poydevori haqida qo‘llanma.",
    quote: "“Oila — jamiyatning eng muqaddas qo‘rg‘onidir.”",
    chapters: ["Nikoh va oila muqaddasligi", "Juft tanlash mezonlari", "Er-xotin huquq va burchlari", "Oila tinchligini saqlash san’ati", "Farzand tarbiyasi asoslari", "Qarindoshlar bilan ahillik"]
  },
  {
    id: 15,
    title: "Ruhiy tarbiya",
    author: "Shayx Muhammad Sodiq Muhammad Yusuf",
    category: "Diniy-ma’rifiy",
    year: "2008",
    cover: "https://covers.openlibrary.org/b/id/954072-L.jpg?default=false",
    desc: "Qalbni poklash, axloqiy kamolotga erishish, hasad, g‘azab va kibr illatlaridan xalos bo‘lish bo‘yicha amaliy va nazariy darslik.",
    quote: "“Insonning haqiqiy go‘zalligi — poklangan qalbidir.”",
    chapters: ["Poklanish yo‘li", "Nafs bilan kurash", "Riyo va manmanlikni yengish", "Hasad va g‘azabning davosi", "Zuhd, tavakkul va rizo", "Komil inson sifatlari"]
  },
  {
    id: 16,
    title: "Ixtiloflar: sabablar, yechimlar",
    author: "Shayx Muhammad Sodiq Muhammad Yusuf",
    category: "Diniy-ma’rifiy",
    year: "2011",
    cover: "https://covers.openlibrary.org/b/id/15339357-L.jpg?default=false",
    desc: "Jamiyatdagi tushunmovchilik va ixtiloflarning ildizlarini ilmiy tahlil qilib, bag‘rikenglik, birlik va odobli munozara yo‘llarini ko‘rsatuvchi asar.",
    quote: "“Ixtilof qilganda ham birodarlik odobini unutmaslik kerak.”",
    chapters: ["Ixtilofning tarixiy ildizlari", "Ilmsizlik va taassub zarari", "Mujtahid imomlarning odobi", "Munozara madaniyati", "Jamiyat birligi qadri", "Ma’rifat — najot yo‘li"]
  },
  {
    id: 17,
    title: "Guliston",
    author: "Sa’diy Sheroziy",
    category: "Diniy-ma’rifiy",
    year: "1258",
    cover: "https://covers.openlibrary.org/b/id/5888419-L.jpg?default=false",
    desc: "Sharq klassik adabiyotining so‘nmas bo‘stoni: podshohlar siyratidan tortib darveshlar qanoatigacha bo‘lgan sakkiz bob hikmat.",
    quote: "“Odam bolasi bir-birining a’zosidir — bittasi og‘risa, qolganlari halovat topmas.”",
    chapters: ["Podshohlar siyrati va adolat", "Darveshlar axloqi va qanoat", "Sukut va kamtarlik foydasi", "Yoshlik va keksalar ibrati", "Tarbiya ta’siri", "Suhbat odoblari"]
  },
  {
    id: 18,
    title: "Bo‘ston",
    author: "Sa’diy Sheroziy",
    category: "Diniy-ma’rifiy",
    year: "1257",
    cover: "https://covers.openlibrary.org/b/id/6882950-L.jpg?default=false",
    desc: "Adolat, ehson, ishq, tavozu, qanoat va shukronalik haqida she’riy hikoyatlar bilan bezatilgan falsafiy-axloqiy doston.",
    quote: "“El dardiga malham bo‘lmoq — haqiqiy podshohlikdir.”",
    chapters: ["Adolat va tadbir bog‘i", "Ehson va saxiylik", "Ishq va ma’naviy sarxushlik", "Kamtarlik va halimlik", "Qanoat xazinasi", "Shukr va tavba"]
  },
  {
    id: 19,
    title: "Mantiq ut-tayr (Qush tili)",
    author: "Farididdin Attor",
    category: "Diniy-ma’rifiy",
    year: "1177",
    cover: "https://covers.openlibrary.org/b/id/103977-L.jpg?default=false",
    desc: "Simurg‘ni izlab yetti vodiydan o‘tgan qushlar sayohati — insonning o‘z ichki haqiqatini topish yo‘lidagi ramziy sarguzasht.",
    quote: "“Sen izlagan Simurg‘ — o‘ttiz qushning o‘zidan boshqa emas!”",
    chapters: ["Hudhudning da’vati", "Talab va Ishq vodiylari", "Ma’rifat va Istig‘no", "Tavhid va Hayrat vodiysi", "Faqr va Fano manzili", "Simurg‘ oyinasidagi haqiqat"]
  },
  {
    id: 20,
    title: "Ar-Rahiq al-Maxtum (Siyrat)",
    author: "Safiyyurrahmon Muborakpuriy",
    category: "Diniy-ma’rifiy",
    year: "1979",
    cover: "https://covers.openlibrary.org/b/id/7319046-L.jpg?default=false",
    desc: "Payg‘ambarimiz Muhammad sollallohu alayhi vasallamning muborak hayot yo‘llari, sabr-toqatlari va insoniyatga olib kelgan rahmat risolatlari.",
    quote: "“Biz seni faqat olamlarga rahmat qilib yubordik.”",
    chapters: ["Makka davri va ilk vahiy", "Sabr va da’vat sinovlari", "Madinaga hijrat", "Qardoshlik jamiyati qurilishi", "Makka fathi va kechirimlilik", "Vido xutbasi va abadiy o‘gitlar"]
  },

  // ======================== 2. O'ZBEK ADABIYOTI (22 ta) ========================
  {
    id: 21,
    title: "O‘tkan kunlar",
    author: "Abdulla Qodiriy",
    category: "O‘zbek adabiyoti",
    year: "1925",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Abdulla_Qodiriy_haykali.jpg/500px-Abdulla_Qodiriy_haykali.jpg",
    desc: "O‘zbek romanchiligining ilk va eng ulug‘ durdonasi — Otabek va Kumushbibining pok sevgisi hamda XIX asr Turkiston fojiasi.",
    quote: "“Moziyga qaytib ish ko‘rish xayrlik, deydilar.”",
    chapters: []
  },
  {
    id: 22,
    title: "Mehrobdan chayon",
    author: "Abdulla Qodiriy",
    category: "O‘zbek adabiyoti",
    year: "1929",
    cover: "https://covers.openlibrary.org/b/id/6992373-L.jpg?default=false",
    desc: "Qo‘qon xonligi davridagi adolatsizlik, munofiq ulamolar fitnasi hamda Anvar va Ra’noning jasoratli muhabbati haqida tarixiy roman.",
    quote: "“Haqiqatni so‘zlashdan qo‘rqqan qalam — qalam emas.”",
    chapters: ["Solih maxdum madrasasi va Ra’no", "Anvarning mirzolik mahorati", "Xon saroyidagi hasad va fitnalar", "Ra’no va Xudoyorxon sinovi", "Jasoratli qochish va sadoqat", "Tarixiy ibrat xulosasi"]
  },
  {
    id: 23,
    title: "Kecha va kunduz",
    author: "Abdulhamid Cho‘lpon",
    category: "O‘zbek adabiyoti",
    year: "1936",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Cho%CA%BBlpon_1997_Uzbekistan_stamp.jpg/500px-Cho%CA%BBlpon_1997_Uzbekistan_stamp.jpg",
    desc: "Zebining fojiali taqdiri, Razzoq so‘fi jaholati va jadid ma’rifatparvarlarining uyg‘onish orzulari aks etgan shoh roman.",
    quote: "“Adabiyot yashasa — millat yashaydir!”",
    chapters: ["Bahor kelishi va Zebining orzulari", "Akbarali mingboshi xonadoni", "O‘lka taqdiri va jadidlar ovozi", "Saltanat bilan do‘stlik", "Sud majlisi va adolatsizlik", "Tong otishi umidi"]
  },
  {
    id: 24,
    title: "Xamsa: Farhod va Shirin",
    author: "Alisher Navoiy",
    category: "O‘zbek adabiyoti",
    year: "1484",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Alisher_Navoi_-_Five_Poems_%28Quintet%29_-_Walters_W663_-_Top_Exterior.jpg/500px-Alisher_Navoi_-_Five_Poems_%28Quintet%29_-_Walters_W663_-_Top_Exterior.jpg",
    desc: "Chin shahzodasi Farhodning ilm-hunar, mehnat va Shirin ishqidagi beqiyos fidokorligi kuylangan Navoiyning buyuk dostoni.",
    quote: "“Hunarni asrabon netkumdir oxir, olib tufroqqami ketgumdir oxir.”",
    chapters: ["Farhodning bolaligi va ilmga tashnaligi", "Oynayi jahonnamo va safar", "Arman yurtida tosh yo‘nish", "Shirin bilan uchrashuv", "Xisravning makri va Farhod matonati", "Abadiy vafo va komillik"]
  },
  {
    id: 25,
    title: "Xamsa: Layli va Majnun",
    author: "Alisher Navoiy",
    category: "O‘zbek adabiyoti",
    year: "1484",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Layla_and_Majnun2.jpg/500px-Layla_and_Majnun2.jpg",
    desc: "Qays va Laylining maktab davrida boshlangan pok muhabbati, jamiyat to‘siqlari va ilohiy ishq darajasiga ko‘tarilgan sadoqati.",
    quote: "“Ishq o‘ti ko‘ngilni poklab, insonni haqiqatga yetaklaydi.”",
    chapters: ["Maktabda tug‘ilgan muhabbat", "Qaysning sahroga chiqishi", "Laylining iztirobli qasri", "Navfal yordami va jangdan voz kechish", "Sahrodagi so‘nggi uchrashuv", "Ruhlarning birlashuvi"]
  },
  {
    id: 26,
    title: "Mahbub ul-qulub (Ko‘ngillarning sevgilisi)",
    author: "Alisher Navoiy",
    category: "O‘zbek adabiyoti",
    year: "1500",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Statue_of_Alisher_Navoi_%28Gulistan%29.jpg/500px-Statue_of_Alisher_Navoi_%28Gulistan%29.jpg",
    desc: "Hazrat Navoiyning umr xulosasi — jamiyat tabaqalari, axloqiy fazilatlar, do‘stlik, saxovat va insoniylik haqidagi hikmatlar xazinasi.",
    quote: "“Odami ersang demagil odami, onikim yo‘q xalq g‘amidin g‘ami.”",
    chapters: ["Xalq tabaqalari tahlili", "Olimlar, shoirlar va dehqonlar qadri", "Yaxshi xulq va kamtarlik", "Qanoat, sabr va saxovat", "Til ofatlari va rostgo‘ylik", "Tanbeh va hikmatlar"]
  },
  {
    id: 27,
    title: "Qutadg‘u bilig (Saodatga eltuvchi bilim)",
    author: "Yusuf Xos Hojib",
    category: "O‘zbek adabiyoti",
    year: "1069",
    cover: "https://covers.openlibrary.org/b/id/12198829-L.jpg?default=false",
    desc: "Turkiy dunyoning ilk falsafiy-badiiy dostoni: Adolat (Kuntug‘di), Baxt (Oyto‘ldi), Aql (O‘gdulmish) va Qanoat (O‘zg‘urmish) muloqotlari.",
    quote: "“Bilim bilan baxt topilur, adolat bilan davlat turur.”",
    chapters: ["Til va bilimning fazilati", "Kuntug‘di — Adolat timsoli", "Oyto‘ldi — Davlat va baxt tabiati", "O‘gdulmish — Aql va tadbir", "O‘zg‘urmish — Qanoat falsafasi", "El-yurt boshqaruvi odobi"]
  },
  {
    id: 28,
    title: "Navoiy",
    author: "Oybek",
    category: "O‘zbek adabiyoti",
    year: "1944",
    cover: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Oybek_%28Guliston_Magazine%29.jpg",
    desc: "Buyuk mutafakkir va davlat arbobi Alisher Navoiyning Hirot muhitidagi hayoti, ijodi va xalqparvarlik kurashini yorituvchi tarixiy roman.",
    quote: "“So‘z mulkining sultoni qalblarni nurafshon etdi.”",
    chapters: ["Yoshlik yillari va Samarqand safari", "Husayn Boyqaro saroyida vazirlik", "Xalq farovonligi yo‘lidagi qurilishlar", "Jomiy va Navoiy do‘stligi", "Xamsa yaratilishi va fitnalar", "Abadiyatga daxldor meros"]
  },
  {
    id: 29,
    title: "Qutlug‘ qon",
    author: "Oybek",
    category: "O‘zbek adabiyoti",
    year: "1940",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Tashkent_Old_City.jpg/500px-Tashkent_Old_City.jpg",
    desc: "XX asr boshidagi Toshkent hayoti, mard yigit Yo‘lchi va Gulnorning fojiali sevgisi hamda xalqning haq-huquq uchun uyg‘onishi.",
    quote: "“Inson qadri mol-dunyo bilan emas, vijdon bilan o‘lchanadi.”",
    chapters: ["Yo‘lchining Toshkentga kelishi", "Mirzakarimboy xonadonidagi adolatsizlik", "Gulnor bilan pok muhabbat", "1916-yilgi xalq qo‘zg‘oloni", "Shokir ota va do‘stlar madadi", "Ozodlik orzusi"]
  },
  {
    id: 30,
    title: "Shum bola",
    author: "G‘afur G‘ulom",
    category: "O‘zbek adabiyoti",
    year: "1936",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/%D0%93%D0%B0%D1%84%D1%83%D1%80_%D0%93%D1%83%D0%BB%D1%8F%D0%BC_%28%D0%BF%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82%29.jpg/500px-%D0%93%D0%B0%D1%84%D1%83%D1%80_%D0%93%D1%83%D0%BB%D1%8F%D0%BC_%28%D0%BF%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82%29.jpg",
    desc: "Qoravoyning Toshkent bozorlari va dalalaridagi quvnoq, ayni paytda ibratli sarguzashtlari — o‘zbek kulgi nasrining javohiri.",
    quote: "“Inning bo‘lmasa ham, ko‘ngling keng bo‘lsin, bolam.”",
    chapters: ["Eski bozor va do‘stlar sarguzashti", "Sariboyning qo‘rg‘onida", "‘Innan keyin-chi?’ hikoyasi", "Hoji bobo bilan safar", "Hayot maktabining achchiq saboqlari", "Onajon bag‘riga qaytish"]
  },
  {
    id: 31,
    title: "Yulduzli tunlar",
    author: "Pirimqul Qodirov",
    category: "O‘zbek adabiyoti",
    year: "1978",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Registan_Samarkand_Uzbekistan.JPG/500px-Registan_Samarkand_Uzbekistan.JPG",
    desc: "Shoh va shoir Zahiriddin Muhammad Boburning Andijon, Samarqand, Kobul va Hindistondagi murakkab taqdiri hamda qalb kechinmalari.",
    quote: "“Vatan sog‘inchi — shoh tojidan ham og‘irroq tuyg‘u.”",
    chapters: ["Andijon taxtida o‘n ikki yoshli shoh", "Samarqand uchun kurash", "Xonzodabegim jasorati", "Kobulda ma’rifat gulshani", "Panipat jangi va Hindiston", "Vatan sog‘inchi va vasiyat"]
  },
  {
    id: 32,
    title: "Avlodlar dovoni",
    author: "Pirimqul Qodirov",
    category: "O‘zbek adabiyoti",
    year: "1988",
    cover: "https://covers.openlibrary.org/b/id/12945660-L.jpg?default=false",
    desc: "‘Yulduzli tunlar’ning davomi: Humoyun, Akbarshoh va Gulbadanbegim zamonida ilm-fan, bag‘rikenglik va davlatchilik taraqqiyoti.",
    quote: "“Adolat va ma’rifat saltanatni mustahkamlaydi.”",
    chapters: ["Humoyunning og‘ir sinovlari", "Gulbadanbegim va tarixiy xotira", "Akbarshohning bolaligi", "Bagram va sulh siyosati", "Ilm-fan va me’morchilik ravnaqi", "Boburiylar merosi"]
  },
  {
    id: 33,
    title: "Ulug‘bek xazinasi",
    author: "Odil Yoqubov",
    category: "O‘zbek adabiyoti",
    year: "1973",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Ulugh_Beg_Observatory_Museum_02.jpg/500px-Ulugh_Beg_Observatory_Museum_02.jpg",
    desc: "Mirzo Ulug‘bek va uning sadoqatli shogirdi Ali Qushchining Samarqand rasadxonasi hamda noyob ilmiy kutubxonani asrab qolish yo‘lidagi kurashi.",
    quote: "“Dinlar yo‘qolur, saltanatlar o‘tar, ammo olimlarning asarlari abadiy qolur.”",
    chapters: ["Samarqand osmonidagi bulutlar", "Rasadxonadagi so‘nggi kuzatishlar", "Ota va o‘g‘il ziddiyati", "Ali Qushchining ilmiy jasorati", "Xazinani ko‘chirish kechasi", "Ilm nurining boqiyligi"]
  },
  {
    id: 34,
    title: "Ko‘hna dunyo",
    author: "Odil Yoqubov",
    category: "O‘zbek adabiyoti",
    year: "1982",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Woman_in_traditional_Uzbek_long_adras_dress_%28Po-i-Kalyan_complex%2C_2025_Buhara%29.jpg/500px-Woman_in_traditional_Uzbek_long_adras_dress_%28Po-i-Kalyan_complex%2C_2025_Buhara%29.jpg",
    desc: "Sharqning ikki buyuk dahosi — Abu Ali ibn Sino va Abu Rayhon Beruniyning taqdiri, ilm yo‘lidagi matonati va hokimiyat bilan munosabatlari.",
    quote: "“Olimning quroli — haqiqat va sabrdir.”",
    chapters: ["Xorazm Ma’mun akademiyasi", "Beruniy va G‘azna saroyi", "Ibn Sinoning sarsonlik yillari", "Ikki allomaning ilmiy maktublari", "Tib qonunlari yaratilishi", "Ma’naviy g‘alaba"]
  },
  {
    id: 35,
    title: "Ikki eshik orasi",
    author: "O‘tkir Hoshimov",
    category: "O‘zbek adabiyoti",
    year: "1986",
    cover: "https://covers.openlibrary.org/b/id/8819924-L.jpg?default=false",
    desc: "Ikkinchi jahon urushi va undan keyingi yillardagi o‘zbek qishlog‘i odamlarining sabri, muhabbati, xiyonati va matonati haqidagi ta’sirli roman.",
    quote: "“Inson tug‘ilish va o‘lim — ikki eshik orasida yaxshi nom qoldirishi kerak.”",
    chapters: ["Qishloq hayoti va bolalik", "Urush shamoli va Muzaffar taqdiri", "Robiya va Qora amma matonati", "Orif oqsoqolning adolati", "Kimsanning front xatlari", "Vijdon va kechirim"]
  },
  {
    id: 36,
    title: "Dunyoning ishlari",
    author: "O‘tkir Hoshimov",
    category: "O‘zbek adabiyoti",
    year: "1982",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Ceiling_decoration%2C_Navruz_park_2025.jpg/500px-Ceiling_decoration%2C_Navruz_park_2025.jpg",
    desc: "Ona mehri, bolalik xotiralari va insoniy mehr-oqibat haqidagi o‘zbek adabiyotining eng samimiy, ko‘zga yosh keltiruvchi qissasi.",
    quote: "“Ona — farzandining har bir qadamini yuragi bilan his qiladigan farishta.”",
    chapters: ["Oq, oydin kechalar", "Alla va ona duosi", "Tush va haqiqat", "Gilam paypoq hikoyasi", "Iltijo va sog‘inch", "Onalar qadriga yetish"]
  },
  {
    id: 37,
    title: "Tushda kechgan umrlar",
    author: "O‘tkir Hoshimov",
    category: "O‘zbek adabiyoti",
    year: "1994",
    cover: "https://covers.openlibrary.org/b/id/12179038-L.jpg?default=false",
    desc: "Afg‘on urushi va sovet tuzumi davridagi fojeali taqdirlar, Rustam va Shahnozaning og‘ir sinovlari hamda insoniy poklik haqida roman.",
    quote: "“Yolg‘onga qurilgan tizim oxir-oqibat o‘z-o‘zidan qulaydi.”",
    chapters: ["Rustamning yoshlik orzulari", "Afg‘oniston tog‘laridagi sinov", "Komissar Soatovning o‘tmishi", "Shahnozaning sadoqati", "Haqiqatning yuzaga chiqishi", "Pok vijdon tantanasi"]
  },
  {
    id: 38,
    title: "Sariq devni minib",
    author: "Xudoyberdi To‘xtaboyev",
    category: "O‘zbek adabiyoti",
    year: "1968",
    cover: "https://covers.openlibrary.org/b/id/5275099-L.jpg?default=false",
    desc: "Sehrli qalpoqcha topib olgan Hoshimjonning kulgili va ibratli sarguzashtlari — mehnatsiz baxtga erishib bo‘lmasligi haqida ajoyib roman.",
    quote: "“Bilim va mehnatsiz eng sehrli qalpoqcha ham insonni baxtli qila olmaydi.”",
    chapters: ["Sehrli qalpoqchaning topilishi", "Maktabdagi g‘aroyib voqealar", "Agronom va muhandis bo‘lish orzusi", "Sirk va teatr sarguzashtlari", "Xatolarni tushunish", "Haqiqiy bilim sari"]
  },
  {
    id: 39,
    title: "O‘g‘ri va Dahshat (Hikoyalar)",
    author: "Abdulla Qahhor",
    category: "O‘zbek adabiyoti",
    year: "1936–1960",
    cover: "https://covers.openlibrary.org/b/id/4018519-L.jpg?default=false",
    desc: "So‘z zargari Abdulla Qahhorning ixcham, ammo teran ma’noli shoh hikoyalari: ‘O‘g‘ri’, ‘Bemor’, ‘Anor’, ‘Dahshat’ va ‘Asror bobo’.",
    quote: "“Adabiyot atomdan kuchli, lekin uning kuchini o‘tin yorishga sarflamaslik kerak.”",
    chapters: ["O‘g‘ri: Qobil boboning ho‘kizi", "Bemor: Sotiboldining iztirobi", "Anor: Turobjonning halolligi", "Dahshat: Unsinning jasorati", "Mayiz yemagan xotin", "Hikoyachilik mahorati"]
  },
  {
    id: 40,
    title: "Sinchalak",
    author: "Abdulla Qahhor",
    category: "O‘zbek adabiyoti",
    year: "1958",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Ferganadall_%28Satellitebild%29.jpg/500px-Ferganadall_%28Satellitebild%29.jpg",
    desc: "Kichkina qushcha — sinchalakdek jasur Saida Aliyevaning qishloqdagi eski qarashlarga qarshi matonatli mehnati va insoniy qadr-qimmati.",
    quote: "“Kichkina qush ham osmonni ko‘tarib turishga qodir deb hisoblaydi.”",
    chapters: ["Saidaning Bo‘ston qishlog‘iga kelishi", "Qalandarov fe’l-atvori", "Yangilik va eski qarashlar to‘qnashuvi", "Mehnatkash ayollar qo‘llovi", "Haqiqatning g‘alabasi", "Kamtarlik va qat’iyat"]
  },
  {
    id: 41,
    title: "Shaytanat",
    author: "Tohir Malik",
    category: "O‘zbek adabiyoti",
    year: "1992–2001",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Tashkent_at_night_2026_01.jpg/500px-Tashkent_at_night_2026_01.jpg",
    desc: "Jinoyat olami, nafsoniyat, adolat uchun kurash va inson qalbidagi ezgulik bilan yovuzlik o‘rtasidagi keskin to‘qnashuv haqidagi mashhur asar.",
    quote: "“Eng dahshatli qamoq — insonning o‘z vijdoni oldidagi azobidir.”",
    chapters: ["Asadbekning bolalik jarohati", "Qora dunyo qonunlari", "Elchinning san’at va adolat yo‘li", "Zulmat ichidagi nur", "Xiyonatning badali", "Tavba va halollik sabog‘i"]
  },
  {
    id: 42,
    title: "Alvido, bolalik",
    author: "Tohir Malik",
    category: "O‘zbek adabiyoti",
    year: "1989",
    cover: "https://covers.openlibrary.org/b/id/1160958-L.jpg?default=false",
    desc: "O‘smirlarning hayot yo‘li tanlovi, tarbiya mas’uliyati, do‘stlik va halollikning yosh qalblardagi o‘rni haqidagi ta’sirli qissa.",
    quote: "“Bolalikni asrash — kelajak avlod vijdonini asrash demakdir.”",
    chapters: ["Qamariddin va uning do‘stlari", "Noto‘g‘ri qadamning boshlanishi", "Ota-ona va maktab e’tibori", "Do‘stlik sinovi", "Xatoni tuzatish imkoni", "Ulg‘ayish mas’uliyati"]
  },

  // ======================== 3. JAHON ADABIYOTI (22 ta) ========================
  {
    id: 43,
    title: "Alkimyogar",
    author: "Paulo Koelo",
    category: "Jahon adabiyoti",
    year: "1988",
    cover: "https://covers.openlibrary.org/b/id/7414780-L.jpg?default=false",
    desc: "Andalusiyalik cho‘pon Santiyagoning o‘z Shaxsiy Taqdirini izlab Misr ehromlari sari qilgan sehrli va hikmatli sayohati.",
    quote: "“Qayerda xazinang bo‘lsa, yuraging ham o‘sha yerda bo‘ladi.”",
    chapters: []
  },
  {
    id: 44,
    title: "Kichkina shahzoda",
    author: "Antuan de Sent-Ekzyuperi",
    category: "Jahon adabiyoti",
    year: "1943",
    cover: "https://covers.openlibrary.org/b/id/10708272-L.jpg?default=false",
    desc: "B-612 asteroididan kelgan kichkina shahzodaning do‘stlik, atirguliga sadoqati va kattalar dunyosiga bergan dono savollari.",
    quote: "“Eng muhim narsani ko‘z bilan ko‘rib bo‘lmaydi, faqat yurak bilan ilg‘ash mumkin.”",
    chapters: ["Sahrodagi uchrashuv va qo‘y rasmi", "B-612 sayyorasi va mag‘rur atirgul", "Kattalar sayyoralari bo‘ylab sayohat", "Yer sayyorasi va dono Tulki", "Qulga olish — mas’uliyat demakdir", "Yulduzlar ostidagi xayrlashuv"]
  },
  {
    id: 45,
    title: "1984",
    author: "Jorj Oruell",
    category: "Jahon adabiyoti",
    year: "1949",
    cover: "https://covers.openlibrary.org/b/id/9267242-L.jpg?default=false",
    desc: "Totalitar jamiyat, axborot nazorati va inson erkinligi uchun kurash haqidagi jahon adabiyotining eng mashhur antiutopiya romani.",
    quote: "“Ozodlik — bu ikki karra ikki to‘rt ekanini aytish huquqidir.”",
    chapters: []
  },
  {
    id: 46,
    title: "Molxona (Hayvonlar fermasi)",
    author: "Jorj Oruell",
    category: "Jahon adabiyoti",
    year: "1945",
    cover: "https://covers.openlibrary.org/b/id/11261770-L.jpg?default=false",
    desc: "Tenglik shiori bilan boshlangan qo‘zg‘olonning qanday qilib yangi diktaturaga aylanishini ko‘rsatuvchi o‘tkir allegorik qissa.",
    quote: "“Barcha hayvonlar tengdir, lekin ba’zilari boshqalardan ko‘ra tengroqdir.”",
    chapters: ["Keksa Mayorning orzusi", "Ferma qo‘zg‘oloni va yetti amr", "Snouboll va Napoleon ziddiyati", "Shamol tegirmoni va yolg‘onlar", "Mehnatkash Bokserning taqdiri", "Shiorlarning o‘zgarishi"]
  },
  {
    id: 47,
    title: "Jinoyat va jazo",
    author: "Fyodor Dostoyevskiy",
    category: "Jahon adabiyoti",
    year: "1866",
    cover: "https://covers.openlibrary.org/b/id/9411873-L.jpg?default=false",
    desc: "Rodion Raskolnikovning g‘ayriinsoniy nazariyasi, dahshatli jinoyati va Sonia Marmeladova yordamida vijdon azobi orqali poklanishi.",
    quote: "“Inson o‘z vijdonidan hech qayerga qochib qutula olmaydi.”",
    chapters: ["Peterburgning tor ko‘chalari va reja", "Sudxo‘r kampir uyida", "Tergovchi Porfiriy Petrovich bilan duel", "Sonia Marmeladova va rahm-shafqat", "Vijdon azobi va iqror", "Sibir va ruhiy qayta tug‘ilish"]
  },
  {
    id: 48,
    title: "Aka-uka Karamazovlar",
    author: "Fyodor Dostoyevskiy",
    category: "Jahon adabiyoti",
    year: "1880",
    cover: "https://covers.openlibrary.org/b/id/8272336-L.jpg?default=false",
    desc: "E’tiqod, shubha, erkin iroda va axloqiy mas’uliyat masalalari Dmitriy, Ivan va Alyosha Karamazovlar taqdirida yoritilgan buyuk roman.",
    quote: "“Har birimiz barcha narsa uchun barchaning oldida mas’ulmiz.”",
    chapters: ["Karamazovlar xonadoni", "Starets Zosima va Alyosha", "Ivanning ‘Buyuk Inkvizitor’ dostoni", "Dmitriyning ehtiroslari va gumon", "Sud jarayoni va haqiqat", "Kechirim va umid"]
  },
  {
    id: 49,
    title: "Urush va tinchlik",
    author: "Lev Tolstoy",
    category: "Jahon adabiyoti",
    year: "1869",
    cover: "https://covers.openlibrary.org/b/id/12621906-L.jpg?default=false",
    desc: "Napoleon urushlari davridagi insoniy taqdirlar: Andrey Bolkonskiy, Pyer Bezuxov va Natasha Rostovaning hayotiy izlanishlari.",
    quote: "“Soddalik, ezgulik va haqiqat bo‘lmagan joyda buyuklik yo‘q.”",
    chapters: ["1805-yil va Austerlits osmoni", "Natasha Rostovaning ilk bali", "Pyer Bezuxovning ma’naviy izlanishlari", "Borodino jangi va Andreyning tafakkuri", "Platon Karatayev hikmati", "Tinchlik va oila saodati"]
  },
  {
    id: 50,
    title: "Anna Karenina",
    author: "Lev Tolstoy",
    category: "Jahon adabiyoti",
    year: "1878",
    cover: "https://covers.openlibrary.org/b/id/2560652-L.jpg?default=false",
    desc: "Muhabbat, oila burchi, jamiyat ikkiyuzlamachiligi hamda Konstantin Levinning halol mehnat va hayot ma’nosi haqidagi falsafasi.",
    quote: "“Barcha baxtli oilalar bir-biriga o‘xshaydi, har bir baxtsiz oila o‘zicha baxtsizdir.”",
    chapters: ["Oblonskiylar uyidagi parokandalik", "Moskva vokzalidagi uchrashuv", "Anna va Vronskiy tanlovi", "Levinning qishloq va mehnat falsafasi", "Jamiyat bosimi va yolg‘izlik", "Insoniy haqiqat izlash"]
  },
  {
    id: 51,
    title: "Usta va Margarita",
    author: "Mixail Bulgakov",
    category: "Jahon adabiyoti",
    year: "1967",
    cover: "https://covers.openlibrary.org/b/id/12947486-L.jpg?default=false",
    desc: "Qo‘lyozmalar yonmasligi, chin muhabbatning qudrati va riyokor jamiyatning o‘tkir hajviy tanqidi aks etgan sirli falsafiy roman.",
    quote: "“Qo‘lyozmalar yonmaydi!”",
    chapters: ["Patriarx hovuzidagi g‘alati suhbat", "Pontiy Pilat haqidagi roman", "Usta va uning sadoqatli Margaritasi", "Moskvadagi sirli tomoshalar", "Kechirim va jasorat", "Abadiy osoyishtalik"]
  },
  {
    id: 52,
    title: "Graf Monte-Kristo",
    author: "Aleksandr Dyuma",
    category: "Jahon adabiyoti",
    year: "1844",
    cover: "https://covers.openlibrary.org/b/id/14566393-L.jpg?default=false",
    desc: "Tuhmat bilan If qal’asiga tashlangan Edmond Dantesning sabr-matonati, abbat Faria saboqlari va adolat izlash sarguzashtlari.",
    quote: "“Insoniyatning barcha hikmati ikki so‘zda jamlangan: kutish va umid qilish.”",
    chapters: ["Marsel porti va xiyonat", "If qal’asi va abbat Faria", "Monte-Kristo orolidagi xazina", "Sirli grafning Parijga qaytishi", "Yaxshilik va jazo o‘lchovi", "Kutish va umid qilish"]
  },
  {
    id: 53,
    title: "Xo‘rlanganlar (Bechoralar)",
    author: "Viktor Gyugo",
    category: "Jahon adabiyoti",
    year: "1862",
    cover: "https://covers.openlibrary.org/b/id/12721865-L.jpg?default=false",
    desc: "Jan Valjanning yepiskop Miriyelning rahm-shafqati tufayli butunlay yangi, oliyjanob insonga aylanishi hamda adolat va mehr dostoni.",
    quote: "“Dunyoda eng qudratli kuch — bu vaqti kelgan g‘oya va kechiruvchi mehrdir.”",
    chapters: ["Yepiskopning kumush shamdonlari", "Jan Valjanning ruhiy o‘zgarishi", "Kozetta va Fantine taqdiri", "Inspektor Javer va qonun", "Parij barrikadalaridagi jasorat", "Oliyjanoblik xotimasi"]
  },
  {
    id: 54,
    title: "Yolg‘izlikning yuz yili",
    author: "Gabriel Garsia Markes",
    category: "Jahon adabiyoti",
    year: "1967",
    cover: "https://covers.openlibrary.org/b/id/12627383-L.jpg?default=false",
    desc: "Makondo qishlog‘i va Buendia sulolasining yetti avlodi orqali vaqt, xotira, urush va yolg‘izlik haqidagi sehrli realizm shoh asari.",
    quote: "“O‘lim emas, unutilish va yolg‘izlik insonni yengadi.”",
    chapters: ["Makondo shahrining tashkil topishi", "Melkiadesning sehrli kashfiyotlari", "Polkovnik Aureliano Buendia", "Ursulaning matonati", "Yomg‘ir va xotira sinovi", "Sulola tarixining yakuni"]
  },
  {
    id: 55,
    title: "Chol va dengiz",
    author: "Ernest Xeminguey",
    category: "Jahon adabiyoti",
    year: "1952",
    cover: "https://covers.openlibrary.org/b/id/463307-L.jpg?default=false",
    desc: "84 kun baliq tutolmagan kubalik keksa baliqchi Santyagoning ulkan marlin bilan uch kunlik mardona olishuvi.",
    quote: "“Insonni yo‘q qilish mumkin, lekin uni yengib bo‘lmaydi.”",
    chapters: ["Santyago va sadoqatli Manolin", "Ochiq dengizga yolg‘iz safar", "Ulkan marlin bilan kurash", "Og‘riq va matonat sinovi", "Akulalar hujumi va jasorat", "Sohilga qaytish va hurmat"]
  },
  {
    id: 56,
    title: "Buyuk Getsbi",
    author: "Frensis Skott Fitsjerald",
    category: "Jahon adabiyoti",
    year: "1925",
    cover: "https://covers.openlibrary.org/b/id/10590366-L.jpg?default=false",
    desc: "1920-yillar Amerika orzusi, dabdabali ziyofatlar ortidagi bo‘shliq va Jey Getsbining yashil chiroqqa tikilgan umidlari.",
    quote: "“Biz oqimga qarshi suzib, tinmay o‘tmishga qaytamiz.”",
    chapters: ["Nik Karraueyning Uest-Eggga kelishi", "Getsbining hashamatli ziyofatlari", "Ko‘rfaz narigi tarafidagi yashil chiroq", "Deyzi bilan uchrashuv", "Boylik va axloq ziddiyati", "Amerika orzusining tanazzuli"]
  },
  {
    id: 57,
    title: "Uch og‘ayni",
    author: "Erix Mariya Remark",
    category: "Jahon adabiyoti",
    year: "1936",
    cover: "https://covers.openlibrary.org/b/id/6569785-L.jpg?default=false",
    desc: "Urushdan keyingi og‘ir davrda uch do‘st — Robbi, Otto va Gotfridning beqiyos sadoqati hamda Patrisiya bilan pok muhabbati.",
    quote: "“Do‘stlik — hayot bo‘ronlarida buzilmaydigan yagona qal’adir.”",
    chapters: ["Avtoustaxonadagi uch do‘st", "‘Karl’ avtomobili va Patrisiya", "Iqtisodiy inqiroz va sadoqat", "Dengiz bo‘yidagi baxtli kunlar", "Xastalik va fidoyilik", "Do‘stlik xotirasi"]
  },
  {
    id: 58,
    title: "G‘arbiy frontda o‘zgarish yo‘q",
    author: "Erix Mariya Remark",
    category: "Jahon adabiyoti",
    year: "1929",
    cover: "https://covers.openlibrary.org/b/id/12706822-L.jpg?default=false",
    desc: "Urushning hech qanday shon-shuhrati yo‘qligi, balki u bir butun yosh avlodning orzularini yakson qilishi haqidagi ta’sirli roman.",
    quote: "“Urushda g‘olib bo‘lmaydi — unda faqat insoniylik yutqazadi.”",
    chapters: ["Maktab partasidan xandaqlarga", "Katinskiyning do‘stligi", "Xandaq hayoti va qo‘rquv", "Ta’tilda ona bilan uchrashuv", "Tinchlik sog‘inchi", "1918-yil oktyabridagi sukunat"]
  },
  {
    id: 59,
    title: "Martin Iden",
    author: "Jek London",
    category: "Jahon adabiyoti",
    year: "1909",
    cover: "https://covers.openlibrary.org/b/id/9223765-L.jpg?default=false",
    desc: "Oddiy dengizchining ulkan iroda bilan o‘z ustida ishlab buyuk yozuvchiga aylanishi hamda shuhrat va jamiyat qadriyatlaridan hafsalasi pir bo‘lishi.",
    quote: "“Haqiqiy ijod — insonning ichki olovini so‘zga aylantirishdir.”",
    chapters: ["Morzlar xonadoni va Ruf", "Kitoblar olamiga sho‘ng‘ish", "Tahririyatlardan kelgan rad javoblari", "Og‘ir mehnat va tinimsiz ijod", "Kutilmagan shuhrat va yolg‘izlik", "Okean bag‘ridagi xulosa"]
  },
  {
    id: 60,
    title: "Oq kema",
    author: "Chingiz Aytmatov",
    category: "Jahon adabiyoti",
    year: "1970",
    cover: "https://covers.openlibrary.org/b/id/6770435-L.jpg?default=false",
    desc: "Issiqko‘l bo‘yida bobosi Mo‘min bilan yashaydigan yetti yoshli bolaning oq kema, Ona Bug‘u va pok ezgulik haqidagi ertaknamo qissasi.",
    quote: "“Bolalikning pok orzulari kattalarning shafqatsizligidan asralishi lozim.”",
    chapters: ["Sanatash o‘rmon xo‘jaligi va bola", "Portfel va durbin quvonchi", "Shoxdor Ona Bug‘u haqidagi rivoyat", "Mo‘min boboning mehribonligi", "O‘rozqulning zo‘ravonligi", "Issiqko‘l suvlari siri"]
  },
  {
    id: 61,
    title: "Asrga tatigulik kun",
    author: "Chingiz Aytmatov",
    category: "Jahon adabiyoti",
    year: "1980",
    cover: "https://covers.openlibrary.org/b/id/4233272-L.jpg?default=false",
    desc: "Bo‘ronli bekat temiryo‘lchisi Yedigeyning hayoti, Nayman Ona rivoyati va insoniyat xotirasidan mahrum ‘manqurt’ fojiasi.",
    quote: "“O‘z xotirasi va tarixini unutgan inson — manqurtdir.”",
    chapters: ["Bo‘ronli bekat va Qozongap", "Ona-Bayit qabristoni yo‘li", "Nayman Ona va manqurt rivoyati", "Abutolib va tarixiy adolat", "Koinot bilan aloqa va Chegara", "Xotira — insoniylik tayanchi"]
  },
  {
    id: 62,
    title: "Qiyomat",
    author: "Chingiz Aytmatov",
    category: "Jahon adabiyoti",
    year: "1986",
    cover: "https://covers.openlibrary.org/b/id/6934939-L.jpg?default=false",
    desc: "Tabiatni asrash, Avdiy Kallistratovning ruhiy izlanishlari, bo‘rilar Akbara va Toshchaynar taqdiri hamda insoniy vijdon haqida roman.",
    quote: "“Tabiatga qilingan har bir xiyonat insonning o‘ziga qaytadi.”",
    chapters: ["Muyunqum dashtidagi bo‘rilar oilasi", "Avdiyning haqiqat izlash yo‘li", "Brakonyerlar va ochko‘zlik fojiasi", "Baston cho‘ponning matonati", "Issiqko‘l etagidagi to‘qnashuv", "Inson va tabiat uyg‘unligi"]
  },
  {
    id: 63,
    title: "Shamollarda qolgan hislarim",
    author: "Margaret Mitchell",
    category: "Jahon adabiyoti",
    year: "1936",
    cover: "https://covers.openlibrary.org/b/id/14817133-L.jpg?default=false",
    desc: "Skarlett O’Xaraning urush va vayronagarchilik yillaridagi yashash uchun kurashi, metin irodasi va ‘Ertaga yangi kun’ umidi.",
    quote: "“Bu haqda ertaga o‘ylayman — axir ertaga yangi kun boshlanadi!”",
    chapters: ["Tara qo‘rg‘oni va yoshlik", "Fuqarolar urushi alangasi", "Atlanta va qiyin sinovlar", "Tara yerlarini saqlab qolish", "Rett Batler va xarakterlar jangi", "Ertaga — yangi kun"]
  },
  {
    id: 64,
    title: "Faust",
    author: "Iogann Volfgang Gyote",
    category: "Jahon adabiyoti",
    year: "1808",
    cover: "https://covers.openlibrary.org/b/id/6499459-L.jpg?default=false",
    desc: "Butun umrini ilmga bag‘ishlagan doktor Faustning hayot mohiyatini izlash yo‘lidagi shartnomasi, kurashi va bunyodkorlik xulosasi.",
    quote: "“Erkinlik va hayotga faqat har kuni ular uchun kurashgan insongina munosibdir.”",
    chapters: ["Olimning shubhalari va tun", "Mefistofel bilan shartnoma", "Yoshlik va Margarita fojiasi", "San’at va ilm sayohati", "Xalq uchun yer yaratish g‘oyasi", "Abadiy najot siri"]
  },

  // ======================== 4. TARIX VA BIOGRAFIYA (18 ta) ========================
  {
    id: 65,
    title: "Boburnoma",
    author: "Zahiriddin Muhammad Bobur",
    category: "Tarix va biografiya",
    year: "1530",
    cover: "https://covers.openlibrary.org/b/id/4503024-L.jpg?default=false",
    desc: "Jahon adabiyoti va tarixshunosligining nodir durdonasi — Bobur Mirzoning Farg‘ona, Samarqand, Kobul va Hindiston haqidagi samimiy xotiralari.",
    quote: "“Har kimki vafo qilsa, vafo topqusidur.”",
    chapters: ["Farg‘ona vodiysi va Andijon ta’rifi", "Samarqand shahrining go‘zalligi", "Shayboniyxon bilan kurashlar", "Kobul viloyati va obodonchilik", "Hindiston tabiati, ilmi va xalqi", "Sadoqat va adolat o‘gitlari"]
  },
  {
    id: 66,
    title: "Temur tuzuklari",
    author: "Amir Temur",
    category: "Tarix va biografiya",
    year: "XIV asr",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Timurid_minaret_Gur-e-Emir_%28%D0%9C%D0%B0%D0%B2%D0%B7%D0%BE%D0%BB%D0%B5%D0%B9_%D0%93%D1%83%D1%80-%D0%AD%D0%BC%D0%B8%D1%80%2C_Go%CA%BBri_Amir%29%2C_Samarkand.jpg/500px-Timurid_minaret_Gur-e-Emir_%28%D0%9C%D0%B0%D0%B2%D0%B7%D0%BE%D0%BB%D0%B5%D0%B9_%D0%93%D1%83%D1%80-%D0%AD%D0%BC%D0%B8%D1%80%2C_Go%CA%BBri_Amir%29%2C_Samarkand.jpg",
    desc: "Sohibqiron Amir Temurning davlat boshqaruvi, adolat, harbiy strategiya, kengash va qonun ustuvorligi haqidagi qimmatli vasiyatnomasi.",
    quote: "“Kuch — adolatdadir!”",
    chapters: ["Kengash va mashvarat qoidalari", "O‘n ikki ijtimoiy tabaqa", "Adolat va qonun ustuvorligi", "Sarkardalar va lashkar tartibi", "Ilm ahllari va ustalarga ehtirom", "Davlatni mustahkamlash tuzuklari"]
  },
  {
    id: 67,
    title: "Tarixi Rashidiy",
    author: "Mirzo Muhammad Haydar",
    category: "Tarix va biografiya",
    year: "1546",
    cover: "https://covers.openlibrary.org/b/id/8140279-L.jpg?default=false",
    desc: "Markaziy Osiyo, Mo‘g‘uliston va Qashqar tarixini, Temuriylar hamda Bobur davri voqealarini xolis yoritgan noyob tarixiy solnoma.",
    quote: "“Tarix — o‘tmishning ko‘zgusi va kelajakning muallimidir.”",
    chapters: ["Mo‘g‘uliston xonlari tarixi", "Yunusxon va temuriy bog‘lar", "Bobur Mirzo bilan qarindoshlik", "Toshkent va Farg‘ona voqealari", "Qashqar madaniyati", "Xotira va tarixiy xulosalar"]
  },
  {
    id: 68,
    title: "Shajarayi turk",
    author: "Abulg‘ozi Bahodirxon",
    category: "Tarix va biografiya",
    year: "1663",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Konya_Ark_towers_%28%D0%A6%D0%B8%D1%82%D0%B0%D0%B4%D0%B5%D0%BB%D1%8C_%D0%9A%D1%83%D0%BD%D1%8F-%D0%90%D1%80%D0%BA%2C_Ko%CA%BBhna_ark%29%2C_Itchan_Kala%2C_Khiva.jpg/500px-Konya_Ark_towers_%28%D0%A6%D0%B8%D1%82%D0%B0%D0%B4%D0%B5%D0%BB%D1%8C_%D0%9A%D1%83%D0%BD%D1%8F-%D0%90%D1%80%D0%BA%2C_Ko%CA%BBhna_ark%29%2C_Itchan_Kala%2C_Khiva.jpg",
    desc: "Xiva xoni va tarixchi olim Abulg‘ozi Bahodirxonning turkiy xalqlar shajarasi va Xorazm tarixiga bag‘ishlangan sodda va ravon asari.",
    quote: "“Xalqning o‘z tilida yozilgan tarixi — ma’naviy boylikdir.”",
    chapters: ["Turkiy qavmlarning kelib chiqishi", "O‘g‘uzxon davri rivoyatlari", "Xorazm tarixidan sahifalar", "Shayboniylar sulolasi", "Xiva xonligi boshqaruvi", "Tarixiy sadoqat sabog‘i"]
  },
  {
    id: 69,
    title: "Ziji Jadidi Ko‘ragoniy",
    author: "Mirzo Ulug‘bek",
    category: "Tarix va biografiya",
    year: "1437",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Ali_Qushji_map_travels.png/500px-Ali_Qushji_map_travels.png",
    desc: "Samarqand rasadxonasida 1018 yulduzning koordinatasi aniqlangan va yil davomiyligi mislsiz aniqlikda hisoblangan jahonshumul asar.",
    quote: "“Ilm izlash har bir muslim va muslima uchun farzdir.”",
    chapters: ["Samarqand rasadxonasi bunyod etilishi", "Taqvimlar va vaqt hisobi", "1018 yulduz jadvali", "Sayyoralar harakati qonunlari", "Qozizoda Rumiy va Ali Qushchi maktabi", "Jahon astronomiyasiga ta’siri"]
  },
  {
    id: 70,
    title: "Muqaddima (Tarix falsafasi)",
    author: "Ibn Xaldun",
    category: "Tarix va biografiya",
    year: "1377",
    cover: "https://covers.openlibrary.org/b/id/440215-L.jpg?default=false",
    desc: "Sotsiologiya va tarix falsafasining ilk fundamental asari: sivilizatsiyalarning yuksalish va tanazzul qonuniyatlari (Asabiya nazariyasi).",
    quote: "“Davlatlar ham xuddi inson kabi tug‘iladi, yuksaladi va qariydi.”",
    chapters: ["Tarixshunoslikdagi xatolar tahlili", "Insoniyat jamiyati va geografiya", "Asabiya — birdamlik kuchi", "Davlat va iqtisodiyot qonunlari", "Shahar madaniyati va hunarmandchilik", "Ilm-fanning taraqqiyotdagi o‘rni"]
  },
  {
    id: 71,
    title: "Sapiens: Insoniyatning qisqacha tarixi",
    author: "Yuval Noy Harari",
    category: "Tarix va biografiya",
    year: "2011",
    cover: "https://covers.openlibrary.org/b/id/8634250-L.jpg?default=false",
    desc: "Kognitiv, Agrar va Ilmiy inqiloblar orqali Homo sapiens qanday qilib yer yuzida yetakchi turga aylanganini tahlil qiluvchi bestseller.",
    quote: "“Insoniyatni birlashtirgan eng katta kuch — umumiy g‘oyalar va ishonchlardir.”",
    chapters: ["Kognitiv inqilob va til qudrati", "Agrar inqilob: bug‘doy insonni xonakilashtirdimi?", "Yozuv, pul va imperiyalar", "Ilmiy inqilob va kashfiyotlar", "Sanoat va zamonaviy iqtisod", "Baxt va kelajak savollari"]
  },
  {
    id: 72,
    title: "Homo Deus: Ertangi kun tarixi",
    author: "Yuval Noy Harari",
    category: "Tarix va biografiya",
    year: "2015",
    cover: "https://covers.openlibrary.org/b/id/7914168-L.jpg?default=false",
    desc: "Insoniyat ochlik, o‘lat va urushni yenggach, XXI asrda sun’iy intellekt, biotexnologiya va ma’lumotlar asrida qanday sinovlarga duch keladi?",
    quote: "“Kelajakdagi eng muhim savol: ong va intellekt o‘rtasidagi farq nimada?”",
    chapters: ["Insoniyatning yangi kun tartibi", "Antropotsen davri", "Gumanizmning yuksalishi", "Algoritmlar va sun’iy intellekt", "Ma’lumotlar dini (Dataizm)", "Inson erkinligining kelajagi"]
  },
  {
    id: 73,
    title: "Qurollar, mikroblar va po‘lat",
    author: "Jared Daymond",
    category: "Tarix va biografiya",
    year: "1997",
    cover: "https://covers.openlibrary.org/b/id/7884018-L.jpg?default=false",
    desc: "Nima uchun turli qit’alardagi sivilizatsiyalar turlicha tezlikda rivojlandi? Geografiya, qishloq xo‘jaligi va tabiiy omillarning roli.",
    quote: "“Tarix yo‘nalishini xalqlarning irqi emas, atrof-muhit imkoniyatlari belgilagan.”",
    chapters: ["Qit’alar jo‘g‘rofiyasi va o‘qlar", "Dehqonchilik va hayvonlarni xonakilashtirish", "Yozuv va texnologiyalarning tarqalishi", "Epidemiyalar va immunitet omili", "Davlatlar va tashkiliy kuch", "Yevrosiyo ustunligi sabablari"]
  },
  {
    id: 74,
    title: "Ipak yo‘li: Yangi jahon tarixi",
    author: "Piter Frankopan",
    category: "Tarix va biografiya",
    year: "2015",
    cover: "https://covers.openlibrary.org/b/id/8963642-L.jpg?default=false",
    desc: "Dunyo tarixining markazi Markaziy Osiyo — Samarqand, Buxoro va Ipak yo‘li shaharlari bo‘lganini yorituvchi keng ko‘lamli tadqiqot.",
    quote: "“Sharq va G‘arbni bog‘lagan Ipak yo‘li — tamaddunlarning yurak urishidir.”",
    chapters: ["Ipak yo‘lining tug‘ilishi", "Samarqand va Buxoro — jahon markazlari", "Dinlar, tillar va g‘oyalar almashinuvi", "Oltin asr va savdo karvonlari", "Yangi dengiz yo‘llari va o‘zgarishlar", "XXI asrda Ipak yo‘lining tiklanishi"]
  },
  {
    id: 75,
    title: "Ilon Mask: Tesla, SpaceX va kelajak",
    author: "Eshli Vens",
    category: "Tarix va biografiya",
    year: "2015",
    cover: "https://covers.openlibrary.org/b/id/8463846-L.jpg?default=false",
    desc: "Zamonaviy texnologik tadbirkorlik timsoli Ilon Maskning bolaligi, Zip2, PayPal, SpaceX va Tesla’dagi mashaqqatli kurashlari.",
    quote: "“Agar biror narsa yetarlicha muhim bo‘lsa, natija shubhali bo‘lsa ham uni qilaver.”",
    chapters: ["Janubiy Afrikadagi bolalik va kitoblar", "Silikon vodiysidagi ilk qadamlar", "SpaceX va raketalarni qayta qo‘ndirish", "Tesla bilan elektromobil inqilobi", "Inqiroz yoqasida matonat", "Mars va toza energiya orzusi"]
  },
  {
    id: 76,
    title: "Stiv Jobs",
    author: "Uolter Ayzekson",
    category: "Tarix va biografiya",
    year: "2011",
    cover: "https://covers.openlibrary.org/b/id/12374726-L.jpg?default=false",
    desc: "Texnologiya va san’atni birlashtirgan Apple asoschisi Stiv Jobsning hayoti, dizayn falsafasi va dunyoni o‘zgartirgan mahsulotlari.",
    quote: "“Och qoling, aqlsizdek dadil bo‘ling — o‘z yuragingizga quloq soling.”",
    chapters: ["Garajda boshlangan Apple", "Xattotlik darsi va dizayn didi", "Apple’dan ketish va Pixar yutuqlari", "Qaytish va iMac, iPod inqilobi", "iPhone bilan mobil dunyo", "Soddalik — mukammallik cho‘qqisi"]
  },
  {
    id: 77,
    title: "Leonardo da Vinchi",
    author: "Uolter Ayzekson",
    category: "Tarix va biografiya",
    year: "2017",
    cover: "https://covers.openlibrary.org/b/id/8087691-L.jpg?default=false",
    desc: "Rassom, muhandis, anatom va ixtirochi Leonardo da Vinchining cheksiz qiziquvchanligi hamda Uyg‘onish davri mo‘jizalari.",
    quote: "“Bilimga chanqoqlik — har bir kashfiyotning boshlanishidir.”",
    chapters: ["Vinchi qishlog‘i va Verrokkio ustaxonasi", "Kundalik daftarlardagi minglab savollar", "Anatomiya va tabiat kuzatuvlari", "‘Mona Liza’ tabassum siri", "Uchish mashinalari va muhandislik", "San’at va fanning uyg‘unligi"]
  },
  {
    id: 78,
    title: "Eynshteyn: Hayoti va koinoti",
    author: "Uolter Ayzekson",
    category: "Tarix va biografiya",
    year: "2007",
    cover: "https://covers.openlibrary.org/b/id/474440-L.jpg?default=false",
    desc: "Patent idorasi xizmatchisidan zamonaviy fizika asoschisigacha: Albert Eynshteynning tasavvur kuchi, nisbiylik nazariyasi va tinchlikparvarligi.",
    quote: "“Tasavvur bilimdan muhimroqdir, chunki bilim cheklangan.”",
    chapters: ["Kompas sovg‘asi va bolalik hayrati", "Bern patent idorasidagi mo‘jizaviy yil", "Fikriy tajribalar va yorug‘lik tezligi", "Umumiy nisbiylik va koinot", "Tinchlik va gumanizm kurashi", "Abadiy qiziquvchanlik"]
  },
  {
    id: 79,
    title: "Uzoq yo‘l — ozodlik sari",
    author: "Nelson Mandela",
    category: "Tarix va biografiya",
    year: "1994",
    cover: "https://covers.openlibrary.org/b/id/12702407-L.jpg?default=false",
    desc: "27 yil qamoqda o‘tirib ham nafratga berilmagan, kechirim va adolat orqali millatni birlashtirgan Nelson Mandelaning avtobiografiyasi.",
    quote: "“Ta’lim — dunyoni o‘zgartirish uchun ishlatishingiz mumkin bo‘lgan eng kuchli quroldir.”",
    chapters: ["Qunu qishlog‘i va ilk ta’lim", "Adolat uchun huquqiy kurash", "Robben orolidagi 27 yil", "Qamoqxona bog‘i va sabr", "Ozodlik va tinchlik muzokaralari", "Kechirim — haqiqiy g‘alaba"]
  },
  {
    id: 80,
    title: "Avraam Linkoln: G‘olibona hayot",
    author: "Doris Kirns Gudvin",
    category: "Tarix va biografiya",
    year: "2005",
    cover: "https://covers.openlibrary.org/b/id/9286949-L.jpg?default=false",
    desc: "O‘z raqiblarini ham bir jamoaga birlashtira olgan, qullikni bekor qilgan buyuk lider Avraam Linkolnning siyosiy donoligi.",
    quote: "“Dushmanimni do‘stga aylantirganimda uni yenggan bo‘laman.”",
    chapters: ["Yog‘och kulbada o‘tgan bolalik", "Kitoblarga muhabbat va advokatlik", "Raqiblar jamoasini tuzish san’ati", "Ozodlik deklaratsiyasi", "Gettisberg nutqi va qat’iyat", "Insoniy hamdardlik xotimasi"]
  },
  {
    id: 81,
    title: "Aleksandr Makedonskiy",
    author: "Piter Grin",
    category: "Tarix va biografiya",
    year: "1970",
    cover: "https://covers.openlibrary.org/b/id/6946256-L.jpg?default=false",
    desc: "Arastu shogirdi Iskandar Zulqarnaynning Sharqqa yurishlari, Baqtriya va Sug‘diyonadagi janglari hamda ellinizm madaniyati.",
    quote: "“Harakat qiladigan kishi uchun imkonsiz narsaning o‘zi yo‘q.”",
    chapters: ["Arastudan olingan saboqlar", "Sharqqa yurishning boshlanishi", "Sug‘diyona va Spitamen jasorati", "Maroqanda (Samarqand) voqealari", "Madaniyatlar tutashuvi", "Buyuk saltanat saboqlari"]
  },
  {
    id: 82,
    title: "O‘rta Osiyo sivilizatsiyalari tarixi",
    author: "V. V. Bartold",
    category: "Tarix va biografiya",
    year: "1927",
    cover: "https://covers.openlibrary.org/b/id/2267495-L.jpg?default=false",
    desc: "Buyuk sharqshunos olimning Movarounnahr, Xorazm va Farg‘ona shaharsozligi, sug‘orish tizimlari va madaniy yuksalishi haqidagi ilmiy asari.",
    quote: "“Movarounnahr Sharq ilm-fanining eng yorqin beshiklaridan biridir.”",
    chapters: ["Qadimgi sug‘orish va shaharlar", "Buyuk Ipak yo‘li davri", "Somoniylar va Qoraxoniylar madaniyati", "Xorazmshohlar ilmiy muhiti", "Temuriylar Renessansi", "Tarixiy merosning ahamiyati"]
  },

  // ======================== 5. FALSAFA VA PSIXOLOGIYA (18 ta) ========================
  {
    id: 83,
    title: "Fozil odamlar shahri",
    author: "Abu Nasr Forobiy",
    category: "Falsafa va psixologiya",
    year: "X asr",
    cover: "https://covers.openlibrary.org/b/id/12179588-L.jpg?default=false",
    desc: "‘Ikkinchi muallim’ Forobiyning baxtli, adolatli va bilimli jamiyat hamda komil rahbar fazilatlari haqidagi shoh falsafiy asari.",
    quote: "“Baxtga faqat ilm, fazilat va o‘zaro yordam orqali erishiladi.”",
    chapters: ["Insonning jamoaviy tabiati", "Fozil shahar tuzilishi", "Baxt va oliy maqsad", "Fozil rahbarning 12 xislati", "Johil va fozil jamiyat farqi", "Ilm va axloq uyg‘unligi"]
  },
  {
    id: 84,
    title: "Tib qonunlari va Hikmat falsafasi",
    author: "Abu Ali ibn Sino",
    category: "Falsafa va psixologiya",
    year: "1025",
    cover: "https://covers.openlibrary.org/b/id/921475-L.jpg?default=false",
    desc: "Shayx ur-Rais Ibn Sinoning tana va ruh salomatligi, psixologik muvozanat, to‘g‘ri ovqatlanish hamda mantiqiy tafakkur haqidagi merosi.",
    quote: "“Vahima — kasallikning yarmi, xotirjamlik — shifoning boshlanishidir.”",
    chapters: ["Ruh va tananing uzviy bog‘liqligi", "To‘rt mizoj va muvozanat", "Badantarbiya va uyqu gigiyenasi", "Qalb xotirjamligi va kayfiyat", "Mantiq va haqiqatni anglash", "Inson salomatligini asrash"]
  },
  {
    id: 85,
    title: "Davlat (Respublika)",
    author: "Aflotun (Platon)",
    category: "Falsafa va psixologiya",
    year: "Mil. avv. 375",
    cover: "https://covers.openlibrary.org/b/id/14418448-L.jpg?default=false",
    desc: "Adolat nima? G‘or mifologiyasi, ruhning uch qismi va faylasuf-podshohlar boshqaradigan ideal davlat haqidagi abadiy falsafiy dialog.",
    quote: "“Ilm-ma’rifat — qalbni g‘or zulmatidan quyosh nuriga olib chiqadi.”",
    chapters: ["Adolat haqidagi ilk bahs", "Ideal jamiyatning uch tabaqasi", "Donolik, jasorat va tiyilish", "Mashhur G‘or rivoyati", "Ta’lim va musiqa tarbiyasi", "Ruh abadiyati"]
  },
  {
    id: 86,
    title: "Nikomax etikasi",
    author: "Arastu (Aristotel)",
    category: "Falsafa va psixologiya",
    year: "Mil. avv. 340",
    cover: "https://covers.openlibrary.org/b/id/12593945-L.jpg?default=false",
    desc: "Inson hayotining oliy maqsadi — Evdemoniya (baxt), oltin o‘rtalik fazilati va chin do‘stlik mohiyati haqida fundamental asar.",
    quote: "“Biz takror-takror qiladigan ishlarimizmiz; mukammallik — bu harakat emas, odatdir.”",
    chapters: ["Oliy baxt (Evdemoniya) tushunchasi", "Fazilat — ikki chetning o‘rtasi", "Jasorat va saxovat me’yori", "Adolat va qonun ruhi", "Chin do‘stlikning uch turi", "Tafakkuriy hayot saodati"]
  },
  {
    id: 87,
    title: "O‘zim bilan suhbatlar (Mulohazalar)",
    author: "Mark Avreliy",
    category: "Falsafa va psixologiya",
    year: "180",
    cover: "https://covers.openlibrary.org/b/id/13202688-L.jpg?default=false",
    desc: "Rim imperatori va stoik faylasufning har tong o‘zini kamtarlikka, sabrga va burchga chaqirib yozgan shaxsiy kundaliklari.",
    quote: "“Hayotingning baxti — fikrlaringning sifatiga bog‘liqdir.”",
    chapters: ["Ustozlardan olingan minnatdorchilik", "Nazoratimizdagi va tashqaridagi narsalar", "Tonggi shukronalik va sabr", "Qalb qal’asi va ichki osoyishtalik", "Vaqtning qisqaligi va burch", "Koinot bilan uyg‘unlik"]
  },
  {
    id: 88,
    title: "Zardusht tavallosi",
    author: "Fridrix Nitsshe",
    category: "Falsafa va psixologiya",
    year: "1885",
    cover: "https://covers.openlibrary.org/b/id/1017466-L.jpg?default=false",
    desc: "Insonning o‘z zaifliklarini yengib o‘tishi, mustaqil fikrlash, qadriyatlar yaratish va hayotni boricha sevish falsafasi.",
    quote: "“Qalbida tartibsizlik bo‘lgan kishigina o‘zidan porloq yulduz tug‘dira oladi.”",
    chapters: ["Tog‘dan tushgan donishmand", "Ruhning uch evrilishi: tuya, sher, bola", "O‘z-o‘zini yengish irodasi", "Yolg‘izlik va ijodkorlik", "Qadriyatlarning yangilanishi", "Hayotga ‘Ha’ deyish"]
  },
  {
    id: 89,
    title: "Atom odatlar",
    author: "Jeyms Klir",
    category: "Falsafa va psixologiya",
    year: "2018",
    cover: "https://covers.openlibrary.org/b/id/12539702-L.jpg?default=false",
    desc: "Har kuni 1 foizga yaxshilanish, kichik odatlar yordamida shaxsiyatni qayta qurish va katta natijalarga erishishning amaliy qo‘llanmasi.",
    quote: "“Siz maqsadlaringiz darajasiga emas, tizimlaringiz darajasiga tushasiz.”",
    chapters: []
  },
  {
    id: 90,
    title: "Sekin va tez fikrlash",
    author: "Daniel Kaneman",
    category: "Falsafa va psixologiya",
    year: "2011",
    cover: "https://covers.openlibrary.org/b/id/13290711-L.jpg?default=false",
    desc: "Nobel mukofoti sovrindorining inson ongi — tez, hissiy ‘1-tizim’ va sekin, mantiqiy ‘2-tizim’ qanday qaror qabul qilishi haqidagi tadqiqoti.",
    quote: "“Intuitsiya kuchli, ammo muhim qarorlarda mantiqiy tahlil zarur.”",
    chapters: ["Ikki tizim: tez va sekin aql", "Kognitiv illyuziyalar va diqqat", "Evristik xatolar va stereotiplar", "Yo‘qotishdan qo‘rqish psixologiyasi", "Haddan ortiq ishonch tuzog‘i", "Tajriba qiluvchi va eslovchi ‘Men’"]
  },
  {
    id: 91,
    title: "Ma’no izlagan inson",
    author: "Viktor Frankl",
    category: "Falsafa va psixologiya",
    year: "1946",
    cover: "https://covers.openlibrary.org/b/id/8516506-L.jpg?default=false",
    desc: "Konslager dahshatlaridan omon qolgan psixiatr Viktor Franklning logoterapiya — hayot ma’nosini topish orqali har qanday azobni yengish nazariyasi.",
    quote: "“Yashash uchun ‘Nima uchun?’ degan savoli bor inson har qanday ‘Qanday qilib?’ga dosh beradi.”",
    chapters: ["Sinovlar ichida insoniy qadr", "Ichki erkinlik — olib qo‘yib bo‘lmaydigan boylik", "Logoterapiya asoslari", "Ma’noning uch manbai", "Azob-uqubatni matonatga aylantirish", "Kelajakka umid"]
  },
  {
    id: 92,
    title: "Muvaffaqiyatli insonlarning 7 ko‘nikmasi",
    author: "Stiven Kovi",
    category: "Falsafa va psixologiya",
    year: "1989",
    cover: "https://covers.openlibrary.org/b/id/10079937-L.jpg?default=false",
    desc: "Proaktivlik, maqsadni ko‘zlab boshlash, muhim ishlarni birinchi o‘ringa qo‘yish va ‘Yutuq–Yutuq’ hamkorligi tamoyillari.",
    quote: "“Avval tushunishga intiling, so‘ngra tushunilishni kuting.”",
    chapters: ["Xarakter etikasi va proaktivlik", "Oxirini ko‘zlab boshlash", "Muhimni shoshilinchdan ajratish", "Yutuq–Yutuq (Win-Win) tafakkuri", "Empatik tinglash va sinergiya", "Arrani o‘tkirlash (doimiy yangilanish)"]
  },
  {
    id: 93,
    title: "Do‘st orttirish va odamlarga ta’sir o‘tkazish",
    author: "Deyl Karnegi",
    category: "Falsafa va psixologiya",
    year: "1936",
    cover: "https://covers.openlibrary.org/b/id/13314878-L.jpg?default=false",
    desc: "Samimiy qiziqish, tanqid qilmaslik, minnatdorlik bildirish va boshqalarning nuqtai nazarini hurmat qilish orqali sog‘lom munosabatlar qurish.",
    quote: "“Insonning ismi uning uchun har qanday tildagi eng yoqimli tovushdir.”",
    chapters: ["Odamlarga muomala qilish sirlari", "Yoqimli inson bo‘lishning 6 usuli", "Bahsda g‘olib chiqishning yagona yo‘li — undan qochish", "Samimiy maqtov va e’tirof", "Xatolarni odob bilan ko‘rsatish", "Ishonch va do‘stlikni asrash"]
  },
  {
    id: 94,
    title: "Bezovtalikdan xalos bo‘lish sirlari",
    author: "Deyl Karnegi",
    category: "Falsafa va psixologiya",
    year: "1948",
    cover: "https://covers.openlibrary.org/b/id/10829208-L.jpg?default=false",
    desc: "‘Bugungi kun bilan yashash’ tamoyili, stressni yengish, muammolarni tahlil qilish va ruhiy xotirjamlikka erishish bo‘yicha amaliy maslahatlar.",
    quote: "“Kecha va ertaning yukini bugunga qo‘shmang — bugungi kunda yashang.”",
    chapters: ["Germetik bo‘lmalarda yashash", "Tashvishni tahlil qilish formulasi", "Band bo‘lish — bezovtalikning davosi", "Adolatsiz tanqidga munosabat", "Charchoqni yengish va dam olish", "Shukronalik va xotirjamlik"]
  },
  {
    id: 95,
    title: "Odamlar o‘ynaydigan o‘yinlar",
    author: "Erik Bern",
    category: "Falsafa va psixologiya",
    year: "1964",
    cover: "https://covers.openlibrary.org/b/id/8281189-L.jpg?default=false",
    desc: "Tranzakt tahlil asoschisi Erik Bernning inson ruhiyatidagi Ota-ona, Kattalar va Bola holatlari hamda muloqotdagi psixologik o‘yinlar tahlili.",
    quote: "“O‘yinlardan xoli samimiy muloqot — ruhiy yetuklik belgisidir.”",
    chapters: ["Ruhiyatning uch holati", "Muloqot tranzaksiyalari", "Vaqt o‘tkazish va marosimlar", "Hayotiy o‘yinlar tahlili", "‘Ha, lekin...’ o‘yini", "Samimiyat va mustaqillikka chiqish"]
  },
  {
    id: 96,
    title: "Ta’sir psixologiyasi",
    author: "Robert Chaldini",
    category: "Falsafa va psixologiya",
    year: "1984",
    cover: "https://covers.openlibrary.org/b/id/431011-L.jpg?default=false",
    desc: "Ishontirish va ijtimoiy ta’sirning olti universal tamoyili: o‘zaro almashinuv, sadoqat, ijtimoiy isbot, yoqtirish, nufuz va tanqislik.",
    quote: "“Ta’sir mexanizmlarini bilish — manipulyatsiyadan himoyalanish kalitidir.”",
    chapters: ["Avtomatik fikrlash va qisqa yo‘llar", "O‘zaro javob qaytarish qoidasi", "Ijtimoiy isbot va ko‘pchilik ta’siri", "Nufuz va ishonch omili", "Tanqislik prinsipi", "Onli qaror qabul qilish"]
  },
  {
    id: 97,
    title: "Oqim (Flow): Baxt psixologiyasi",
    author: "Mixay Chiksentmixayi",
    category: "Falsafa va psixologiya",
    year: "1990",
    cover: "https://covers.openlibrary.org/b/id/11041932-L.jpg?default=false",
    desc: "Inson o‘z ishiga shu qadar berilib ketadiki, vaqt to‘xtagandek tuyuladi — optimal tajriba va chuqur mamnuniyat holatini yaratish ilmi.",
    quote: "“Baxt — tasodif emas, balki diqqatni boshqara olish mahoratidir.”",
    chapters: ["Baxt haqidagi noto‘g‘ri tasavvurlar", "Diqqat va psixik energiya", "Oqim holatining 8 sharti", "Qiyinchilik va mahorat muvozanati", "Mehnatni zavqqa aylantirish", "Hayotga yaxlit ma’no berish"]
  },
  {
    id: 98,
    title: "Emotsional intellekt",
    author: "Daniel Goleman",
    category: "Falsafa va psixologiya",
    year: "1995",
    cover: "https://covers.openlibrary.org/b/id/1359485-L.jpg?default=false",
    desc: "Nima uchun EQ ko‘pincha IQ dan muhimroq? O‘z hissiyotlarini tushunish, boshqarish, empatiya va ijtimoiy ko‘nikmalar haqida kitob.",
    quote: "“Aql va hissiyot hamkorlik qilganda inson eng yuksak natijalarga erishadi.”",
    chapters: ["Hissiy miya va aql", "O‘z-o‘zini anglash", "G‘azab va stressni boshqarish", "Ichki motivatsiya va optimizm", "Empatiya — boshqalarni his qilish", "Sog‘lom rahbarlik va muloqot"]
  },
  {
    id: 99,
    title: "Boy ota, kambag‘al ota",
    author: "Robert Kiyosaki",
    category: "Falsafa va psixologiya",
    year: "1997",
    cover: "https://covers.openlibrary.org/b/id/8315603-L.jpg?default=false",
    desc: "Moliyaviy savodxonlik, aktiv va passivlar o‘rtasidagi farq, pul uchun ishlash o‘rniga pulni ishlatish haqida mashhur asar.",
    quote: "“Eng kuchli aktiv — bu sizning bilimingiz va moliyaviy tafakkuringizdir.”",
    chapters: ["Ikki otaning ikki xil sabog‘i", "Aktiv va passivni farqlash", "O‘z biznesingiz haqida o‘ylang", "Moliyaviy IQni oshirish", "Qo‘rquv va dangasalikni yengish", "Erkinlik sari ilk qadamlar"]
  },
  {
    id: 100,
    title: "Bobilning eng boy odami",
    author: "Jorj Kleyson",
    category: "Falsafa va psixologiya",
    year: "1926",
    cover: "https://covers.openlibrary.org/b/id/10491331-L.jpg?default=false",
    desc: "Qadimgi Bobil rivoyatlari orqali berilgan abadiy moliyaviy hikmatlar: avval o‘zingizga to‘lang, xarajatlarni nazorat qiling va halol sarmoya kiriting.",
    quote: "“Topgan daromadingizning kamida o‘ndan birini o‘zingiz uchun asrab qo‘ying.”",
    chapters: ["Arkadning oltin sirlari", "Hamyonni to‘ldirishning 7 usuli", "Omad ma’budasi va mehnat", "Oltinning 5 qonuni", "Qarzdorlikdan qutulish rejasi", "Halol mehnatning qadri"]
  },

  // ======================== 6. FAN VA TEXNOLOGIYA (16 ta) ========================
  {
    id: 101,
    title: "Al-Jabr val-Muqobala",
    author: "Muhammad ibn Muso al-Xorazmiy",
    category: "Fan va texnologiya",
    year: "820",
    cover: "https://covers.openlibrary.org/b/id/1746716-L.jpg?default=false",
    desc: "Algebra faniga asos solgan va ‘algoritm’ atamasini jahon ilm-faniga olib kirgan buyuk vatandoshimiz al-Xorazmiyning tarixiy asari.",
    quote: "“Sonlar va tenglamalar zamirida koinotning aniq mantiqi yashaydi.”",
    chapters: ["Bog‘doddagi ‘Bayt ul-Hikma’", "O‘nlik sanoq tizimi va nol", "Tenglamalarni yechish usullari", "Geometrik isbotlar", "Amaliy meros va yer o‘lchash", "Algoritm — zamonaviy dasturlash asosi"]
  },
  {
    id: 102,
    title: "Qonuni Mas’udiy va Hindiston",
    author: "Abu Rayhon Beruniy",
    category: "Fan va texnologiya",
    year: "1030",
    cover: "https://covers.openlibrary.org/b/id/246486-L.jpg?default=false",
    desc: "Yerning radiusini hayratlanarli aniqlikda o‘lchagan, okean ortida qit’a borligini bashorat qilgan qomusiy olim Beruniyning ilmiy kashfiyotlari.",
    quote: "“Haqiqiy olimning vazifasi — tajriba va mantiq bilan haqiqatni izlashdir.”",
    chapters: ["Yerning shakli va o‘lchamlari", "Astronomiya va quyosh harakati", "Mineralogiya va solishtirma og‘irlik", "‘Hindiston’ — qiyosiy madaniyatshunoslik", "Ilmiy xolislik tamoyili", "Jahon faniga qo‘shgan hissasi"]
  },
  {
    id: 103,
    title: "Vaqtning qisqacha tarixi",
    author: "Stiven Xoking",
    category: "Fan va texnologiya",
    year: "1988",
    cover: "https://covers.openlibrary.org/b/id/10432365-L.jpg?default=false",
    desc: "Katta portlash, qora tuynuklar, vaqt o‘qi va kvant gravitatsiyasi haqida oddiy kitobxon uchun tushunarli tilda yozilgan jahonshumul asar.",
    quote: "“Yulduzlarga qarang, oyog‘ingiz ostiga emas — qiziquvchan bo‘ling.”",
    chapters: ["Koinot haqidagi tasavvurlarimiz", "Fazo va vaqt nisbiyligi", "Kengayayotgan koinot", "Qora tuynuklar va Xoking nurlanishi", "Vaqtning uch yo‘nalishi", "Hamma narsa nazariyasi sari"]
  },
  {
    id: 104,
    title: "Kosmos",
    author: "Karl Sagan",
    category: "Fan va texnologiya",
    year: "1980",
    cover: "https://covers.openlibrary.org/b/id/8283901-L.jpg?default=false",
    desc: "Kosmik okean sohilidan turib galaktikalar, yulduzlar evolyutsiyasi va insoniyatning koinotdagi o‘rni haqida ilhomlantiruvchi sayohat.",
    quote: "“Bizning vujudimizdagi moddalar qadimiy yulduzlar bag‘rida yaratilgan.”",
    chapters: ["Kosmik okean sohillari", "Yulduzlar hayoti va siri", "Iskandariya kutubxonasi xotirasi", "Sayyoralar bo‘ylab parvoz", "Koinotdagi hayot izlari", "‘Och ko‘k nuqta’ — Yerimizni asraylik"]
  },
  {
    id: 105,
    title: "Nisbiylik nazariyasi",
    author: "Albert Eynshteyn",
    category: "Fan va texnologiya",
    year: "1916",
    cover: "https://covers.openlibrary.org/b/id/10478466-L.jpg?default=false",
    desc: "Fazo, vaqt, massa va energiya o‘rtasidagi chuqur bog‘liqlikni (E = mc²) keng kitobxonlar ommasi uchun tushuntiruvchi klassik ilmiy asar.",
    quote: "“Tabiat o‘z sirlarini yashirmaydi, u shunchaki nozik va teran tuzilgan.”",
    chapters: ["Klassik mexanika chegaralari", "Yorug‘lik tezligining doimiyligi", "Vaqt sekinlashuvi va uzunlik qisqarishi", "Massa va energiya ekvivalentligi", "Gravitatsiya — fazo-vaqt egriligi", "Zamonaviy texnologiyalardagi o‘rni"]
  },
  {
    id: 106,
    title: "Xudbin gen",
    author: "Richard Dokinz",
    category: "Fan va texnologiya",
    year: "1976",
    cover: "https://covers.openlibrary.org/b/id/133936-L.jpg?default=false",
    desc: "Evolyutsiyaga genlar nuqtai nazaridan qarash, tabiiy tanlanish mexanizmi va madaniy axborot tashuvchisi — ‘mem’ tushunchasi.",
    quote: "“Inson — nafaqat genlar, balki g‘oyalar va madaniyat merosxo‘ridir.”",
    chapters: ["Nega biz mavjudmiz?", "Replikatorlar va DNK", "Genlar va jamoaviy hamkorlik", "Tabiatdagi altruizm siri", "Memlar — madaniy evolyutsiya birligi", "Inson tafakkurining erkinligi"]
  },
  {
    id: 107,
    title: "Noldan birga (Zero to One)",
    author: "Piter Til",
    category: "Fan va texnologiya",
    year: "2014",
    cover: "https://covers.openlibrary.org/b/id/9002334-L.jpg?default=false",
    desc: "Startaplar, haqiqiy innovatsiya (1 dan N ga emas, 0 dan 1 ga sakrash) va kelajakni barpo etuvchi texnologiyalar haqida kitob.",
    quote: "“Keyingi Bill Geyts operatsion tizim yaratmaydi, keyingi Larri Peyj esa qidiruv tizimi qilmaydi.”",
    chapters: ["Kelajak sirlari", "Noldan birga o‘tish falsafasi", "Raqobat emas, noyob qiymat yaratish", "Kuchli jamoa va madaniyat", "Savdo va tarqatish san’ati", "Inson va mashina hamkorligi"]
  },
  {
    id: 108,
    title: "Innovatorning dilemmasi",
    author: "Kleyton Kristensen",
    category: "Fan va texnologiya",
    year: "1997",
    cover: "https://covers.openlibrary.org/b/id/9274687-L.jpg?default=false",
    desc: "Nima uchun eng muvaffaqiyatli yirik kompaniyalar ham yangi ‘buzg‘unchi’ (disruptive) texnologiyalar paydo bo‘lganda bozorni boy beradilar?",
    quote: "“Bugungi mijozlarni tinglash ba’zan ertangi innovatsiyani ko‘rmay qolishga olib keladi.”",
    chapters: ["Muvaffaqiyatning yashirin tuzog‘i", "Barqaror va buzg‘unchi texnologiyalar", "Kichik bozorlarning katta kelajagi", "Tashkiliy qadriyatlar va moslashuv", "Yangi bozorlarni kashf etish", "Doimiy yangilanish strategiyasi"]
  },
  {
    id: 109,
    title: "Toza kod (Clean Code)",
    author: "Robert Martin",
    category: "Fan va texnologiya",
    year: "2008",
    cover: "https://covers.openlibrary.org/b/id/8065615-L.jpg?default=false",
    desc: "O‘qish oson, tushunarli, ishonchli va sifatli dasturiy ta’minot yaratish san’ati hamda muhandislik kasbiy etikasi.",
    quote: "“Kod yozishdan ko‘ra uni o‘qishga o‘n barobar ko‘proq vaqt sarflanadi.”",
    chapters: ["Toza kodning ahamiyati", "Ma’noli nomlash qoidalari", "Kichik va bitta vazifali funksiyalar", "Izohlar emas, o‘zini tushuntiruvchi kod", "Xatolarni to‘g‘ri boshqarish", "Birlik testlari va refaktoring"]
  },
  {
    id: 110,
    title: "Pragmatik dasturchi",
    author: "Endryu Xant va Devid Tomas",
    category: "Fan va texnologiya",
    year: "1999",
    cover: "https://covers.openlibrary.org/b/id/10143650-L.jpg?default=false",
    desc: "Dasturiy muhandislikda ustalik sari: DRY tamoyili, ortogonallik, avtomatlashtirish va doimiy o‘rganish madaniyati.",
    quote: "“O‘z hunaringizga mas’uliyat va mehr bilan yondashing.”",
    chapters: ["Pragmatik falsafa va mas’uliyat", "Takrorlamaslik (DRY) va moslashuvchanlik", "Asboblar qudrati va avtomatlashtirish", "Paranoid dasturlash va shartnomalar", "Talablarni to‘g‘ri tushunish", "Doimiy bilim sarmoyasi"]
  },
  {
    id: 111,
    title: "Algoritmlar: Qurish va tahlil",
    author: "Tomas Kormen",
    category: "Fan va texnologiya",
    year: "1990",
    cover: "https://covers.openlibrary.org/b/id/2341462-L.jpg?default=false",
    desc: "Kompyuter fanining klassik ‘Bibliya’si: saralash, graf algoritmlari, dinamik dasturlash va murakkablik tahlili asoslari.",
    quote: "“Samarali algoritm — murakkab muammoni nafis yechimga aylantiruvchi san’atdir.”",
    chapters: ["Algoritmlar va asimptotik tahlil", "Saralash va izlash usullari", "Ma’lumot tuzilmalari: daraxtlar va xesh", "Dinamik dasturlash tamoyili", "Graflar va eng qisqa yo‘l", "NP-to‘liq muammolar"]
  },
  {
    id: 112,
    title: "Sun’iy intellekt 2041",
    author: "Kay-Fu Li",
    category: "Fan va texnologiya",
    year: "2021",
    cover: "https://upload.wikimedia.org/wikipedia/commons/8/83/Artificial_Intelligence_relation_to_Generative_Models_subset%2C_Venn_diagram.png",
    desc: "Yaqin yigirma yilda sun’iy intellekt ta’lim, tibbiyot, san’at va mehnat bozorini qanday o‘zgartirishini ko‘rsatuvchi ilmiy-badiiy tahlil.",
    quote: "“Sun’iy intellekt insonni almashtirish uchun emas, uning ijodkorligini oshirish uchun xizmat qilishi lozim.”",
    chapters: ["Chuqur o‘rganish va kompyuter ko‘rishi", "Ta’limda shaxsiylashtirilgan ustozlar", "Tibbiyot va erta tashxis", "Avtonom shaharlar", "Inson mehnatining yangi ko‘rinishlari", "SI etikasi va hamkorlik"]
  },
  {
    id: 113,
    title: "Superintellekt",
    author: "Nik Bostrom",
    category: "Fan va texnologiya",
    year: "2014",
    cover: "https://covers.openlibrary.org/b/id/8039542-L.jpg?default=false",
    desc: "Mashinalar intellekti inson aqlidan o‘zib ketganida yuzaga keladigan imkoniyatlar, xavfsizlik va qadriyatlarni muvofiqlashtirish masalalari.",
    quote: "“Kelajak texnologiyalarini boshqarishda donolik tezlikdan muhimroqdir.”",
    chapters: ["Intellekt portlashi yo‘llari", "Superintellekt turlari", "Nazorat muammosi", "Qadriyatlarni muvofiqlashtirish (Alignment)", "Xavfsizlik madaniyati", "Insoniyatning umumiy mas’uliyati"]
  },
  {
    id: 114,
    title: "Hayot 3.0",
    author: "Maks Tegmark",
    category: "Fan va texnologiya",
    year: "2017",
    cover: "https://covers.openlibrary.org/b/id/8064230-L.jpg?default=false",
    desc: "Sun’iy intellekt davrida inson bo‘lish nimani anglatadi? Biologik, madaniy va texnologik hayot bosqichlarining chuqur tahlili.",
    quote: "“Biz kelajakni bashorat qiluvchi tomoshabinlar emas, uni bunyod etuvchi me’morlarmiz.”",
    chapters: ["Hayotning uch bosqichi", "Idrok, xotira va hisoblash", "Yaqin kelajak ssenariylari", "Ong va his qilish tabiati", "Uzoq kelajak va kosmos", "Maqsadli texnologiya sari"]
  },
  {
    id: 115,
    title: "Fizika va falsafa",
    author: "Verner Geyzenberg",
    category: "Fan va texnologiya",
    year: "1958",
    cover: "https://covers.openlibrary.org/b/id/10206873-L.jpg?default=false",
    desc: "Kvant mexanikasi asoschilaridan birining noaniqlik tamoyili, atom olami va inson bilishining chegaralari haqidagi falsafiy mulohazalari.",
    quote: "“Biz kuzatayotgan narsa tabiatning o‘zi emas, balki bizning savol qo‘yish usulimizga javob berayotgan tabiatdir.”",
    chapters: ["Qadimgi falsafa va atom tushunchasi", "Kvant nazariyasi inqilobi", "Noaniqlik tamoyili ma’nosi", "Til va mantiqning chegaralari", "Kuzatuvchi va voqelik", "Zamonaviy ilm-fan va madaniyat"]
  },
  {
    id: 116,
    title: "Olamning kelib chiqishi: Katta portlash",
    author: "Saymon Singx",
    category: "Fan va texnologiya",
    year: "2004",
    cover: "https://covers.openlibrary.org/b/id/11508-L.jpg?default=false",
    desc: "Qadimgi yunon astronomlaridan Edvin Xabbl va relikt nurlanish kashfiyotigacha — koinotning yaralish sirini ochgan olimlar tarixi.",
    quote: "“Har bir buyuk kashfiyot dadil gipoteza va sabrli tekshiruvdan tug‘iladi.”",
    chapters: ["Yerdan osmongacha ilk o‘lchovlar", "Galiley va Nyuton qonunlari", "Xabbl va uzoqlashayotgan galaktikalar", "Katta portlash nazariyasining tug‘ilishi", "Relikt nurlanishining kashf etilishi", "Koinotning ulug‘vor tarixi"]
  }
];

/* --------------------------------------------------------------------------
   KITOB SAHIFALARINI TUZISH (TO'LIQ KO'P BOBLI VA KO'P SAHIFALI MATN)
   -------------------------------------------------------------------------- */
const CATEGORY_STYLES = {
  "Diniy-ma’rifiy": {
    bg1: "#09251c",
    bg2: "#164838",
    accent: "#d4af37",
    emblem: "✦",
    introPhrase: "Ilohiy hikmat, qalb tarbiyasi va ma’rifat nuri",
    closingPhrase: "Bu bob insonni pok e’tiqod, go‘zal axloq va tafakkurga chorlaydi."
  },
  "O‘zbek adabiyoti": {
    bg1: "#1a2f27",
    bg2: "#2c4c3e",
    accent: "#e5c45c",
    emblem: "❦",
    introPhrase: "Milliy ruh, tarixiy xotira va badiiy so‘z nafosati",
    closingPhrase: "Muallif ushbu sahifalarda xalqimizning dardi, orzusi va ma’naviy qudratini mahorat bilan tasvirlaydi."
  },
  "Jahon adabiyoti": {
    bg1: "#1d243b",
    bg2: "#2f3d63",
    accent: "#e2be53",
    emblem: "❖",
    introPhrase: "Insoniyat tafakkuri, ruhiy izlanishlar va abadiy qadriyatlar",
    closingPhrase: "Asarning bu qismida qahramonlar taqdiri orqali umumbashariy haqiqatlar ochib beriladi."
  },
  "Tarix va biografiya": {
    bg1: "#331e16",
    bg2: "#573527",
    accent: "#dfba4f",
    emblem: "◈",
    introPhrase: "Moziy saboqlari, buyuk shaxslar jasorati va davr manzaralari",
    closingPhrase: "Tarixiy dalillar va hayotiy tajriba kelajak avlodlar uchun ishonchli yo‘lchi yulduz bo‘lib xizmat qiladi."
  },
  "Falsafa va psixologiya": {
    bg1: "#241935",
    bg2: "#3d2b59",
    accent: "#e6c45a",
    emblem: "✧",
    introPhrase: "Aql, ruhiyat, idrok va komil shaxsiyat sirlari",
    closingPhrase: "Ushbu mulohazalar insonning o‘z ichki dunyosini anglashi va hayot sifatini oshirishiga ko‘maklashadi."
  },
  "Fan va texnologiya": {
    bg1: "#0e2836",
    bg2: "#18465e",
    accent: "#e0be53",
    emblem: "⚛",
    introPhrase: "Ilmiy kashfiyotlar, mantiqiy tafakkur va kelajak ufqlar",
    closingPhrase: "Ilm-fanning bu yutuqlari koinot qonuniyatlarini chuqurroq anglash va insoniyat taraqqiyotiga xizmat qiladi."
  }
};

function buildCategoryNarrative(book, chapterTitle, chIndex, totalChapters) {
  const style = CATEGORY_STYLES[book.category] || CATEGORY_STYLES["Jahon adabiyoti"];
  const romanNums = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  const roman = romanNums[chIndex] || String(chIndex + 1);

  const stageDescriptions = [
    `${book.author}ning “${book.title}” asari (${book.year}) o‘z davrining eng muhim g‘oyalarini mujassam etgan bo‘lib, “${chapterTitle}” deb nomlangan ilk bobdayoq kitobxonni asarning asosiy ruhi va falsafiy muhitiga olib kiradi.`,
    `Ikkinchi bosqichda — “${chapterTitle}” bo‘limida muallif voqealar rivojini chuqurlashtirib, asosiy g‘oya va qahramonlar oldida turgan hal qiluvchi sinovlarni batafsil ochib beradi.`,
    `Asarning uchinchi bobida (“${chapterTitle}”) ziddiyatlar va ilmiy-badiiy tahlil yanada keskinlashadi. ${book.author} bu o‘rinda kuzatuvchanlik va teran mantiq bilan eng nozik jihatlarga e’tibor qaratadi.`,
    `To‘rtinchi bob — “${chapterTitle}” asarning kulminatsion nuqtalaridan biri sanaladi. Bu yerda ilgari surilgan fikrlar nafaqat asar doirasida, balki bugungi kun kitobxoni hayotida ham chuqur aks-sado beradi.`,
    `Beshinchi bobda (“${chapterTitle}”) oldingi boblarda ko‘tarilgan barcha savollar bir nuqtaga jamlanib, yechim sari dadil qadamlar tashlanadi hamda hayotiy tajribaning asl mevasi ko‘rsatiladi.`,
    `Yakunlovchi oltinchi bob — “${chapterTitle}” butun asarning ma’naviy va ilmiy xulosasini o‘zida aks ettiradi. Unda o‘quvchi uchun amaliy saboqlar va kelajak sari ilhomlantiruvchi fikrlar jamlangan.`
  ];

  const p1 = stageDescriptions[chIndex % stageDescriptions.length];
  const p2 = `${style.introPhrase} nuqtai nazaridan qaraganda, mazkur asarning markaziy mazmuni quyidagicha namoyon bo‘ladi: ${book.desc} Har bir sahifa o‘quvchini shoshilmasdan fikr yuritishga, voqea va hodisalar zamiridagi asl sabab-oqibatlarni ilg‘ashga undaydi.`;
  const p3 = `${book.author} “${chapterTitle}” bobini bayon etar ekan, tildagi aniqlik va tafakkurdagi teranlikni uyg‘unlashtiradi. ${style.closingPhrase} Shu bois bu asar ${book.category.toLowerCase()} yo‘nalishidagi eng qimmatli manbalardan biri sifatida e’tirof etiladi.`;

  return {
    chapter: `${roman} bob: ${chapterTitle}`,
    heading: `${chapterTitle}`,
    paragraphs: [p1, p2, p3],
    quote: chIndex === totalChapters - 1 || chIndex === 0 ? book.quote : ""
  };
}

const bookPagesCache = new Map();

function getBookPages(book) {
  if (!book) return [];
  if (bookPagesCache.has(book.id)) {
    return bookPagesCache.get(book.id);
  }

  let pages = [];

  if (book.isQuran) {
    pages = QURAN_PAGES.map((p) => ({ ...p }));
  } else if (CUSTOM_BOOK_PAGES[book.id]) {
    const basePages = CUSTOM_BOOK_PAGES[book.id].map((p) => ({ ...p }));
    const bonusPages = [
      {
        chapter: "V bob: Asarning badiiy va falsafiy qimmati",
        heading: `“${book.title}” — zamonlar osha yashaydigan g‘oyalar`,
        paragraphs: [
          `${book.author} yaratgan “${book.title}” asari (${book.year}) o‘z davri chegaralaridan chiqib, turli avlod kitobxonlari uchun ma’naviy tayanchga aylangan. Asardagi har bir obraz va g‘oya inson qalbining eng nozik torlarini chertadi.`,
          `Mutaxassislar ta’kidlashicha, ushbu kitobning kuchi — muallifning voqelikni halol, bo‘yoqsiz va chuqur hamdardlik bilan tasvirlashidadir. ${book.desc}`,
          `Kitobxon asar davomida nafaqat voqealarni kuzatadi, balki o‘z hayoti, qarorlari va qadriyatlari haqida ham qayta o‘ylab ko‘rish imkoniga ega bo‘ladi.`
        ],
        quote: book.quote
      },
      {
        chapter: "VI bob: Kitobxonga eslatma va xulosa",
        heading: "Mutolaadan olingan amaliy saboqlar",
        paragraphs: [
          `Har bir yaxshi kitob o‘qib bo‘lingandan keyin ham inson ongida yashashda davom etadi. “${book.title}” asarini mutolaa qilgan kishi sabr, matonat, rostgo‘ylik va ilmga intilish naqadar muhimligini yana bir bor his qiladi.`,
          `Ushbu asardagi g‘oyalarni kundalik hayotga tatbiq etish — mutolaaning eng oliy samarasidir. Qalam va tafakkur orqali qoldirilgan bu meros kelajak avlodlarga ham nur sochib turaveradi.`
        ],
        quote: `“Mutolaa — buyuk aqllar bilan suhbatlashishning eng go‘zal yo‘lidir.”`
      }
    ];
    pages = basePages.concat(bonusPages);
  } else {
    const chapterTitles = Array.isArray(book.chapters) && book.chapters.length > 0
      ? book.chapters
      : [
          "Muqaddima va asosiy g‘oya",
          "Asosiy tushunchalar va rivoj",
          "Tahlil va hayotiy misollar",
          "Chuqur mushohada va burilish",
          "Amaliy qo‘llanilish va ibrat",
          "Xulosa va yakuniy fikrlar"
        ];

    const prefacePage = {
      chapter: "Muqaddima",
      heading: `${book.title} — ${book.author}`,
      paragraphs: [
        `Ushbu nashr mashhur muallif ${book.author}ning “${book.title}” (${book.year}) asarining ko‘p bobli to‘liq mutolaa talqinidir. Asar “${book.category}” ruknining eng sara durdonalaridan biri sanaladi.`,
        `Qisqacha mazmuni va maqsadi: ${book.desc}`,
        `Keyingi sahifalarda siz asarning barcha boblari bilan ketma-ket tanishib, 3D varaqlash hamda ovozli o‘qib berish (Audio TTS) imkoniyatlaridan to‘liq foydalanishingiz mumkin.`
      ],
      quote: book.quote
    };

    const bodyPages = chapterTitles.map((chTitle, idx) =>
      buildCategoryNarrative(book, chTitle, idx, chapterTitles.length)
    );

    const epiloguePage = {
      chapter: "Xotima",
      heading: "Asar yuzasidan yakuniy xulosa",
      paragraphs: [
        `“${book.title}” asari mutolaasi yakuniga yetar ekan, ${book.author} ilgari surgan asosiy g‘oyalar xotiramizda mustahkam o‘rin egallaydi. Har bir bobda ko‘tarilgan masalalar insonning bilimini boyitib, dunyoqarashini kengaytiradi.`,
        `Mazkur asarni qayta-qayta mutolaa qilish har gal yangi ma’no qatlamlarini ochishga yordam beradi. Al-Ma’rifat kutubxonasida keyingi durdona asarlarni ham o‘qishda davom eting.`
      ],
      quote: book.quote
    };

    pages = [prefacePage, ...bodyPages, epiloguePage];
  }

  bookPagesCache.set(book.id, pages);
  return pages;
}

/* --------------------------------------------------------------------------
   SVG / CANVAS FALLBACK MUQOVA GENERATORI (ONERROR UCHUN)
   -------------------------------------------------------------------------- */
const fallbackCoverCache = new Map();

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let current = "";

  for (let i = 0; i < words.length; i += 1) {
    const testLine = current ? `${current} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && current) {
      lines.push(current);
      current = words[i];
    } else {
      current = testLine;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function createFallbackCoverDataUrl(book) {
  if (!book) return "";
  if (fallbackCoverCache.has(book.id)) {
    return fallbackCoverCache.get(book.id);
  }

  const style = CATEGORY_STYLES[book.category] || CATEGORY_STYLES["Diniy-ma’rifiy"];

  try {
    const canvas = document.createElement("canvas");
    canvas.width = 420;
    canvas.height = 580;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      // Gradient background
      const grad = ctx.createLinearGradient(0, 0, 420, 580);
      grad.addColorStop(0, style.bg1);
      grad.addColorStop(1, style.bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 420, 580);

      // Subtle radial glow
      const glow = ctx.createRadialGradient(210, 210, 20, 210, 210, 230);
      glow.addColorStop(0, "rgba(212, 175, 55, 0.22)");
      glow.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 420, 580);

      // Ornate gold double frame
      ctx.strokeStyle = style.accent;
      ctx.lineWidth = 3;
      ctx.strokeRect(18, 18, 384, 544);
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.55;
      ctx.strokeRect(28, 28, 364, 524);
      ctx.globalAlpha = 1;

      // Top category pill text
      ctx.fillStyle = style.accent;
      ctx.font = "600 15px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(book.category.toUpperCase(), 210, 74);

      // Decorative emblem
      ctx.font = "40px Georgia, serif";
      ctx.fillText(style.emblem, 210, 140);

      // Book Title wrapped
      ctx.fillStyle = "#FAF6F0";
      ctx.font = "700 28px Georgia, serif";
      const titleLines = wrapCanvasText(ctx, book.title, 320).slice(0, 5);
      let y = 220;
      titleLines.forEach((line) => {
        ctx.fillText(line, 210, y);
        y += 38;
      });

      // Divider line
      ctx.strokeStyle = style.accent;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(120, y + 14);
      ctx.lineTo(300, y + 14);
      ctx.stroke();

      // Author
      ctx.fillStyle = style.accent;
      ctx.font = "600 18px Inter, sans-serif";
      const authorLines = wrapCanvasText(ctx, book.author, 320).slice(0, 2);
      let ay = 468;
      authorLines.forEach((line) => {
        ctx.fillText(line, 210, ay);
        ay += 24;
      });

      // Year & Brand footer
      ctx.fillStyle = "rgba(250, 246, 240, 0.68)";
      ctx.font = "500 13px Inter, sans-serif";
      ctx.fillText(`${book.year} • AL-MA’RIFAT`, 210, 532);

      const url = canvas.toDataURL("image/png");
      fallbackCoverCache.set(book.id, url);
      return url;
    }
  } catch (_err) {
    // Fallback to inline SVG if Canvas fails
  }

  const esc = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="580" viewBox="0 0 420 580">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${style.bg1}"/><stop offset="100%" stop-color="${style.bg2}"/></linearGradient></defs>
    <rect width="420" height="580" fill="url(#g)"/>
    <rect x="18" y="18" width="384" height="544" fill="none" stroke="${style.accent}" stroke-width="3"/>
    <text x="210" y="80" fill="${style.accent}" font-size="16" font-family="sans-serif" text-anchor="middle">${esc(book.category.toUpperCase())}</text>
    <text x="210" y="260" fill="#FAF6F0" font-size="24" font-family="Georgia,serif" font-weight="bold" text-anchor="middle">${esc(book.title.slice(0, 32))}</text>
    <text x="210" y="480" fill="${style.accent}" font-size="17" font-family="sans-serif" text-anchor="middle">${esc(book.author.slice(0, 34))}</text>
  </svg>`;
  const svgUrl = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  fallbackCoverCache.set(book.id, svgUrl);
  return svgUrl;
}

function attachCoverWithFallback(imgEl, book) {
  if (!imgEl || !book) return;
  imgEl.alt = `${book.title} — ${book.author}`;
  imgEl.onerror = function handleCoverError() {
    imgEl.onerror = null;
    imgEl.src = createFallbackCoverDataUrl(book);
  };
  imgEl.src = book.cover || createFallbackCoverDataUrl(book);
}

/* --------------------------------------------------------------------------
   ILOVA HOLATI (STATE) VA LOCALSTORAGE BOSHQARUVI
   -------------------------------------------------------------------------- */
const appState = {
  activeCategory: "Barchasi",
  searchQuery: "",
  sortBy: "default",
  pageSize: 16,
  currentCatalogPage: 1,
  visibleLimit: 16,
  bookmarks: {},
  lastBookId: null,

  // Reader state
  currentBook: null,
  currentBookPages: [],
  currentPageIndex: 0,
  isFlipping: false,
  fontSize: 17,
  readerTheme: "paper",

  // TTS state
  ttsSupported: typeof window !== "undefined" && "speechSynthesis" in window,
  ttsPlaying: false,
  ttsPaused: false,
  ttsRate: 1,
  ttsAutoFlip: true,
  ttsVoices: [],
  ttsSelectedVoiceURI: "",
  ttsQueue: [],
  ttsQueuePos: 0,
  ttsSessionId: 0
};

function safeReadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_err) {
    return fallback;
  }
}

function safeWriteStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (_err) {
    // LocalStorage may be restricted in private mode
  }
}

/* --------------------------------------------------------------------------
   DOM ELEMENTLARINI XAVFSIZ OLISH
   -------------------------------------------------------------------------- */
function $(id) {
  return document.getElementById(id);
}

const dom = {
  headerBookCount: $("header-book-count"),
  statTotalBooks: $("stat-total-books"),
  continueReadingBtn: $("continue-reading-btn"),
  siteThemeToggle: $("site-theme-toggle"),

  quranHeroImg: $("quran-hero-img"),
  quranReadBtn: $("quran-read-btn"),
  quranAudioBtn: $("quran-audio-btn"),

  searchInput: $("search-input"),
  clearSearchBtn: $("clear-search-btn"),
  sortSelect: $("sort-select"),
  categoryBar: $("category-bar"),
  resultsCountText: $("results-count-text"),
  bookmarkSummary: $("bookmark-summary"),
  booksGrid: $("books-grid"),
  emptyState: $("empty-state"),
  resetFiltersBtn: $("reset-filters-btn"),
  paginationWrapper: $("pagination-wrapper"),
  loadMoreBtn: $("load-more-btn"),
  paginationPages: $("pagination-pages"),

  readerModal: $("reader-modal"),
  readerBackdrop: $("reader-backdrop"),
  readerShell: $("reader-shell"),
  readerCategoryTag: $("reader-category-tag"),
  readerBookTitle: $("reader-book-title"),
  readerBookAuthor: $("reader-book-author"),
  chapterSelect: $("chapter-select"),
  fontDecBtn: $("font-dec-btn"),
  fontIncBtn: $("font-inc-btn"),
  fontSizeLabel: $("font-size-label"),
  readerCloseBtn: $("reader-close-btn"),

  readerStage: $("reader-stage"),
  flipbookViewport: $("flipbook-viewport"),
  flipbookBook: $("flipbook-book"),
  prevPageBtn: $("prev-page-btn"),
  nextPageBtn: $("next-page-btn"),
  mobilePrevBtn: $("mobile-prev-btn"),
  mobileNextBtn: $("mobile-next-btn"),

  leftChapterName: $("left-chapter-name"),
  leftBookMini: $("left-book-mini"),
  leftPageBody: $("left-page-body"),
  leftPageNum: $("left-page-num"),

  rightChapterName: $("right-chapter-name"),
  rightBookMini: $("right-book-mini"),
  rightPageBody: $("right-page-body"),
  rightPageNum: $("right-page-num"),

  turningLeaf: $("turning-leaf"),
  leafFront: $("leaf-front"),
  leafBack: $("leaf-back"),

  pageCounterText: $("page-counter-text"),
  readingProgressTrack: $("reading-progress-track"),
  readingProgressFill: $("reading-progress-fill"),
  readingProgressPercent: $("reading-progress-percent"),
  bookmarkToast: $("bookmark-toast"),

  ttsPlayBtn: $("tts-play-btn"),
  ttsPauseBtn: $("tts-pause-btn"),
  ttsPauseLabel: $("tts-pause-label"),
  ttsStopBtn: $("tts-stop-btn"),
  ttsStatusText: $("tts-status-text"),
  ttsAutoFlip: $("tts-auto-flip"),
  ttsVoiceSelect: $("tts-voice-select")
};

/* --------------------------------------------------------------------------
   SAYT MAVZUSI (KUNDUZGI / TUNGI REJIM)
   -------------------------------------------------------------------------- */
function applySiteTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", normalized);
  safeWriteStorage(STORAGE_KEYS.SITE_THEME, normalized);
}

/* --------------------------------------------------------------------------
   KATALOGNI FILTRLASH, QIDIRUV VA SAHIFALASH
   -------------------------------------------------------------------------- */
function getFilteredBooks() {
  const q = appState.searchQuery.trim().toLowerCase();

  let list = BOOKS_DATA.filter((book) => {
    const catMatch = appState.activeCategory === "Barchasi" || book.category === appState.activeCategory;
    if (!catMatch) return false;

    if (!q) return true;
    const haystack = `${book.title} ${book.author} ${book.category} ${book.desc}`.toLowerCase();
    return haystack.includes(q);
  });

  if (appState.sortBy === "title") {
    list = [...list].sort((a, b) => a.title.localeCompare(b.title, "uz"));
  } else if (appState.sortBy === "author") {
    list = [...list].sort((a, b) => a.author.localeCompare(b.author, "uz"));
  } else if (appState.sortBy === "bookmarked") {
    list = [...list].sort((a, b) => {
      const ba = appState.bookmarks[a.id] ? 1 : 0;
      const bb = appState.bookmarks[b.id] ? 1 : 0;
      return bb - ba || a.id - b.id;
    });
  }

  return list;
}

function renderCategories() {
  if (!dom.categoryBar) return;
  dom.categoryBar.innerHTML = "";

  CATEGORIES.forEach((cat) => {
    const count =
      cat === "Barchasi"
        ? BOOKS_DATA.length
        : BOOKS_DATA.filter((b) => b.category === cat).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `category-pill${appState.activeCategory === cat ? " active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", appState.activeCategory === cat ? "true" : "false");

    const labelSpan = document.createElement("span");
    labelSpan.textContent = cat;

    const countSpan = document.createElement("span");
    countSpan.className = "cat-count";
    countSpan.textContent = String(count);

    btn.appendChild(labelSpan);
    btn.appendChild(countSpan);

    btn.addEventListener("click", () => {
      appState.activeCategory = cat;
      appState.currentCatalogPage = 1;
      appState.visibleLimit = appState.pageSize;
      renderCategories();
      renderCatalog();
    });

    dom.categoryBar.appendChild(btn);
  });
}

function renderCatalog() {
  if (!dom.booksGrid) return;
  const filtered = getFilteredBooks();
  const total = filtered.length;

  const bookmarkedCount = Object.keys(appState.bookmarks).length;
  if (dom.bookmarkSummary) {
    dom.bookmarkSummary.textContent = bookmarkedCount > 0 ? `🔖 Saqlangan xatcho‘plar: ${bookmarkedCount} ta` : "";
  }

  if (total === 0) {
    dom.booksGrid.innerHTML = "";
    if (dom.emptyState) dom.emptyState.hidden = false;
    if (dom.paginationWrapper) dom.paginationWrapper.hidden = true;
    if (dom.resultsCountText) dom.resultsCountText.textContent = "0 ta kitob topildi.";
    return;
  }

  if (dom.emptyState) dom.emptyState.hidden = true;

  const startIdx = (appState.currentCatalogPage - 1) * appState.pageSize;
  const endIdx = Math.min(startIdx + appState.visibleLimit, total);
  const slice = filtered.slice(startIdx, endIdx);

  if (dom.resultsCountText) {
    dom.resultsCountText.textContent = `${total} ta kitobdan ${startIdx + 1}–${endIdx} ko‘rsatilmoqda`;
  }

  const fragment = document.createDocumentFragment();

  slice.forEach((book) => {
    const pages = getBookPages(book);
    const savedBookmark = appState.bookmarks[book.id];

    const card = document.createElement("article");
    card.className = "book-card";
    card.tabIndex = 0;
    card.setAttribute("aria-label", `${book.title}, muallif: ${book.author}`);

    const coverWrap = document.createElement("div");
    coverWrap.className = "book-cover-wrap";

    const img = document.createElement("img");
    img.className = "book-cover-img";
    img.loading = "lazy";
    attachCoverWithFallback(img, book);

    const catBadge = document.createElement("span");
    catBadge.className = "book-badge-top";
    catBadge.textContent = book.category;

    const pagesBadge = document.createElement("span");
    pagesBadge.className = "book-pages-pill";
    pagesBadge.textContent = `${pages.length} sahifa`;

    coverWrap.appendChild(img);
    coverWrap.appendChild(catBadge);
    coverWrap.appendChild(pagesBadge);

    if (savedBookmark && typeof savedBookmark.pageIndex === "number") {
      const bmPill = document.createElement("span");
      bmPill.className = "book-bookmark-pill";
      bmPill.textContent = `${savedBookmark.pageIndex + 1}-bet`;
      coverWrap.appendChild(bmPill);
    }

    const body = document.createElement("div");
    body.className = "book-card-body";

    const titleEl = document.createElement("h3");
    titleEl.className = "book-card-title";
    titleEl.textContent = book.title;

    const authorEl = document.createElement("p");
    authorEl.className = "book-card-author";
    authorEl.textContent = `${book.author} • ${book.year}`;

    const descEl = document.createElement("p");
    descEl.className = "book-card-desc";
    descEl.textContent = book.desc;

    const footer = document.createElement("div");
    footer.className = "book-card-footer";

    const readBtn = document.createElement("button");
    readBtn.type = "button";
    readBtn.className = "book-read-btn";
    readBtn.textContent = savedBookmark ? "Mutolaani davom ettirish" : "O‘qish";
    readBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openBookReader(book.id);
    });

    footer.appendChild(readBtn);
    body.appendChild(titleEl);
    body.appendChild(authorEl);
    body.appendChild(descEl);
    body.appendChild(footer);

    card.appendChild(coverWrap);
    card.appendChild(body);

    card.addEventListener("click", () => openBookReader(book.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openBookReader(book.id);
      }
    });

    fragment.appendChild(card);
  });

  dom.booksGrid.innerHTML = "";
  dom.booksGrid.appendChild(fragment);

  renderPaginationControls(total, endIdx);
}

function renderPaginationControls(total, endIdx) {
  if (!dom.paginationWrapper || !dom.paginationPages || !dom.loadMoreBtn) return;

  const totalPages = Math.ceil(total / appState.pageSize);
  dom.paginationWrapper.hidden = total <= appState.pageSize && endIdx >= total;

  // "Yana ko'rsatish" button
  if (endIdx < total) {
    dom.loadMoreBtn.hidden = false;
    const remaining = total - endIdx;
    const nextBatch = Math.min(appState.pageSize, remaining);
    dom.loadMoreBtn.textContent = `Yana ${nextBatch} ta kitob ko‘rsatish (qoldi: ${remaining})`;
  } else {
    dom.loadMoreBtn.hidden = true;
  }

  // Page numbers
  dom.paginationPages.innerHTML = "";
  if (totalPages <= 1) return;

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "page-num-btn";
  prevBtn.textContent = "←";
  prevBtn.disabled = appState.currentCatalogPage <= 1;
  prevBtn.addEventListener("click", () => {
    if (appState.currentCatalogPage > 1) {
      appState.currentCatalogPage -= 1;
      appState.visibleLimit = appState.pageSize;
      renderCatalog();
      scrollToCatalogTop();
    }
  });
  dom.paginationPages.appendChild(prevBtn);

  for (let p = 1; p <= totalPages; p += 1) {
    const pBtn = document.createElement("button");
    pBtn.type = "button";
    pBtn.className = `page-num-btn${p === appState.currentCatalogPage ? " active" : ""}`;
    pBtn.textContent = String(p);
    pBtn.addEventListener("click", () => {
      appState.currentCatalogPage = p;
      appState.visibleLimit = appState.pageSize;
      renderCatalog();
      scrollToCatalogTop();
    });
    dom.paginationPages.appendChild(pBtn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "page-num-btn";
  nextBtn.textContent = "→";
  nextBtn.disabled = appState.currentCatalogPage >= totalPages;
  nextBtn.addEventListener("click", () => {
    if (appState.currentCatalogPage < totalPages) {
      appState.currentCatalogPage += 1;
      appState.visibleLimit = appState.pageSize;
      renderCatalog();
      scrollToCatalogTop();
    }
  });
  dom.paginationPages.appendChild(nextBtn);
}

function scrollToCatalogTop() {
  const section = $("catalog-section");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* --------------------------------------------------------------------------
   3D FLIPBOOK READER MANTIQI
   -------------------------------------------------------------------------- */
function isDesktopSpread() {
  return window.innerWidth > 960;
}

function formatPageHtml(pageData) {
  if (!pageData) return "";
  let html = `<h3 class="chapter-heading">${escapeHtml(pageData.heading)}</h3>`;
  if (pageData.arabic) {
    html += `<div class="arabic-verse" lang="ar" dir="rtl">${escapeHtml(pageData.arabic)}</div>`;
  }
  if (Array.isArray(pageData.paragraphs)) {
    pageData.paragraphs.forEach((para) => {
      html += `<p>${escapeHtml(para)}</p>`;
    });
  }
  if (pageData.quote) {
    html += `<div class="quote-callout">${escapeHtml(pageData.quote)}</div>`;
  }
  return html;
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function openBookReader(bookId, overridePageIndex, autoPlayAudio) {
  const book = BOOKS_DATA.find((b) => b.id === bookId);
  if (!book || !dom.readerModal) return;

  stopTTS();

  appState.currentBook = book;
  appState.currentBookPages = getBookPages(book);

  let startPage = 0;
  if (typeof overridePageIndex === "number") {
    startPage = overridePageIndex;
  } else if (appState.bookmarks[book.id] && typeof appState.bookmarks[book.id].pageIndex === "number") {
    startPage = appState.bookmarks[book.id].pageIndex;
  }

  startPage = Math.max(0, Math.min(startPage, appState.currentBookPages.length - 1));
  if (isDesktopSpread() && startPage % 2 !== 0) {
    startPage -= 1;
  }
  appState.currentPageIndex = startPage;

  if (dom.readerCategoryTag) dom.readerCategoryTag.textContent = book.category;
  if (dom.readerBookTitle) dom.readerBookTitle.textContent = book.title;
  if (dom.readerBookAuthor) dom.readerBookAuthor.textContent = `${book.author} • ${book.year}`;

  populateChapterSelect();
  renderReaderPages();

  dom.readerModal.hidden = false;
  document.body.style.overflow = "hidden";

  appState.lastBookId = book.id;
  safeWriteStorage(STORAGE_KEYS.LAST_BOOK, book.id);
  updateContinueReadingButton();

  if (autoPlayAudio) {
    setTimeout(() => startTTSCurrentPage(), 320);
  }
}

function closeBookReader() {
  if (!dom.readerModal || dom.readerModal.hidden) return;
  stopTTS();
  dom.readerModal.hidden = true;
  document.body.style.overflow = "";
  renderCatalog();
}

function populateChapterSelect() {
  if (!dom.chapterSelect) return;
  dom.chapterSelect.innerHTML = "";
  appState.currentBookPages.forEach((p, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = `${idx + 1}. ${p.chapter}`;
    dom.chapterSelect.appendChild(opt);
  });
}

function renderReaderPages() {
  const pages = appState.currentBookPages;
  const total = pages.length;
  if (total === 0) return;

  const spread = isDesktopSpread();
  let leftIdx = appState.currentPageIndex;
  if (spread && leftIdx % 2 !== 0) {
    leftIdx = Math.max(0, leftIdx - 1);
    appState.currentPageIndex = leftIdx;
  }

  if (spread) {
    const leftPage = pages[leftIdx];
    const rightIdx = leftIdx + 1;
    const rightPage = rightIdx < total ? pages[rightIdx] : null;

    if (dom.leftChapterName) dom.leftChapterName.textContent = leftPage ? leftPage.chapter : "";
    if (dom.leftBookMini) dom.leftBookMini.textContent = appState.currentBook ? appState.currentBook.title : "";
    if (dom.leftPageBody) dom.leftPageBody.innerHTML = formatPageHtml(leftPage);
    if (dom.leftPageNum) dom.leftPageNum.textContent = `${leftIdx + 1}-sahifa`;

    if (rightPage) {
      if (dom.rightChapterName) dom.rightChapterName.textContent = rightPage.chapter;
      if (dom.rightBookMini) dom.rightBookMini.textContent = appState.currentBook ? appState.currentBook.author : "";
      if (dom.rightPageBody) dom.rightPageBody.innerHTML = formatPageHtml(rightPage);
      if (dom.rightPageNum) dom.rightPageNum.textContent = `${rightIdx + 1}-sahifa`;
    } else {
      if (dom.rightChapterName) dom.rightChapterName.textContent = "Yakun";
      if (dom.rightBookMini) dom.rightBookMini.textContent = appState.currentBook ? appState.currentBook.title : "";
      if (dom.rightPageBody) {
        dom.rightPageBody.innerHTML = `
          <h3 class="chapter-heading">Mutolaa yakunlandi</h3>
          <p>Siz “${escapeHtml(appState.currentBook ? appState.currentBook.title : "")}” asarining barcha sahifalarini muvaffaqiyatli o‘qib chiqdingiz.</p>
          <div class="quote-callout">“Bilim — nur, mutolaa esa shu nurga eltuvchi eng sharafli yo‘ldir.”</div>
        `;
      }
      if (dom.rightPageNum) dom.rightPageNum.textContent = "—";
    }

    const shownEnd = Math.min(leftIdx + (rightPage ? 2 : 1), total);
    if (dom.pageCounterText) {
      dom.pageCounterText.textContent = rightPage
        ? `${leftIdx + 1}–${shownEnd} / ${total}-sahifa`
        : `${leftIdx + 1} / ${total}-sahifa`;
    }
    updateReadingProgress(shownEnd, total);
  } else {
    const activePage = pages[appState.currentPageIndex];
    if (dom.rightChapterName) dom.rightChapterName.textContent = activePage ? activePage.chapter : "";
    if (dom.rightBookMini) dom.rightBookMini.textContent = appState.currentBook ? appState.currentBook.title : "";
    if (dom.rightPageBody) dom.rightPageBody.innerHTML = formatPageHtml(activePage);
    if (dom.rightPageNum) dom.rightPageNum.textContent = `${appState.currentPageIndex + 1}-sahifa`;

    if (dom.pageCounterText) {
      dom.pageCounterText.textContent = `${appState.currentPageIndex + 1} / ${total}-sahifa`;
    }
    updateReadingProgress(appState.currentPageIndex + 1, total);
  }

  // Update navigation buttons
  const step = spread ? 2 : 1;
  const atStart = appState.currentPageIndex <= 0;
  const atEnd = appState.currentPageIndex + step >= total;

  if (dom.prevPageBtn) dom.prevPageBtn.disabled = atStart;
  if (dom.mobilePrevBtn) dom.mobilePrevBtn.disabled = atStart;
  if (dom.nextPageBtn) dom.nextPageBtn.disabled = atEnd;
  if (dom.mobileNextBtn) dom.mobileNextBtn.disabled = atEnd;

  if (dom.chapterSelect) {
    dom.chapterSelect.value = String(appState.currentPageIndex);
  }

  // Scroll page bodies to top
  if (dom.leftPageBody && dom.leftPageBody.parentElement && dom.leftPageBody.parentElement.parentElement) {
    dom.leftPageBody.parentElement.parentElement.scrollTop = 0;
  }
  if (dom.rightPageBody && dom.rightPageBody.parentElement && dom.rightPageBody.parentElement.parentElement) {
    dom.rightPageBody.parentElement.parentElement.scrollTop = 0;
  }

  saveCurrentBookmark();
}

function updateReadingProgress(currentEndPage, totalPages) {
  const pct = Math.min(100, Math.round((currentEndPage / Math.max(1, totalPages)) * 100));
  if (dom.readingProgressFill) dom.readingProgressFill.style.width = `${pct}%`;
  if (dom.readingProgressPercent) dom.readingProgressPercent.textContent = `${pct}%`;
  if (dom.readingProgressTrack) dom.readingProgressTrack.setAttribute("aria-valuenow", String(pct));
}

let bookmarkToastTimer = null;
function saveCurrentBookmark() {
  if (!appState.currentBook) return;
  appState.bookmarks[appState.currentBook.id] = {
    pageIndex: appState.currentPageIndex,
    updatedAt: Date.now()
  };
  safeWriteStorage(STORAGE_KEYS.BOOKMARKS, appState.bookmarks);

  if (dom.bookmarkToast) {
    dom.bookmarkToast.classList.add("visible");
    if (bookmarkToastTimer) clearTimeout(bookmarkToastTimer);
    bookmarkToastTimer = setTimeout(() => {
      if (dom.bookmarkToast) dom.bookmarkToast.classList.remove("visible");
    }, 1500);
  }
}

function turnBookPage(direction, keepAudioPlaying) {
  if (appState.isFlipping || !appState.currentBook) return;
  const total = appState.currentBookPages.length;
  const step = isDesktopSpread() ? 2 : 1;
  const targetIndex =
    direction === "next"
      ? appState.currentPageIndex + step
      : appState.currentPageIndex - step;

  if (targetIndex < 0 || targetIndex >= total) return;

  if (!keepAudioPlaying) {
    stopTTS();
  }

  appState.isFlipping = true;

  const outgoingPage = isDesktopSpread()
    ? appState.currentBookPages[direction === "next" ? appState.currentPageIndex + 1 : appState.currentPageIndex]
    : appState.currentBookPages[appState.currentPageIndex];
  const incomingPage = appState.currentBookPages[targetIndex];

  if (dom.turningLeaf && dom.leafFront && dom.leafBack) {
    dom.leafFront.innerHTML = formatPageHtml(outgoingPage || incomingPage);
    dom.leafBack.innerHTML = formatPageHtml(incomingPage);
    dom.turningLeaf.classList.remove("animating-next", "animating-prev");
    void dom.turningLeaf.offsetWidth; // Reflow to trigger CSS animation cleanly
    dom.turningLeaf.classList.add(direction === "next" ? "animating-next" : "animating-prev");
  }

  setTimeout(() => {
    appState.currentPageIndex = targetIndex;
    renderReaderPages();
  }, 260);

  setTimeout(() => {
    if (dom.turningLeaf) {
      dom.turningLeaf.classList.remove("animating-next", "animating-prev");
    }
    appState.isFlipping = false;
    if (keepAudioPlaying) {
      startTTSCurrentPage();
    }
  }, 570);
}

function jumpToPageIndex(index) {
  if (!appState.currentBook) return;
  stopTTS();
  let target = Math.max(0, Math.min(index, appState.currentBookPages.length - 1));
  if (isDesktopSpread() && target % 2 !== 0) {
    target -= 1;
  }
  appState.currentPageIndex = target;
  renderReaderPages();
}

function updateContinueReadingButton() {
  if (!dom.continueReadingBtn) return;
  if (appState.lastBookId) {
    const book = BOOKS_DATA.find((b) => b.id === appState.lastBookId);
    if (book) {
      dom.continueReadingBtn.hidden = false;
      dom.continueReadingBtn.title = `Davom ettirish: ${book.title}`;
      return;
    }
  }
  dom.continueReadingBtn.hidden = true;
}

/* --------------------------------------------------------------------------
   OVOZLI O'QIB BERISH TIZIMI (TTS — CHIROYLI AKSENT VA AVTO-VARAQLASH)
   -------------------------------------------------------------------------- */
function loadTTSVoices() {
  if (!appState.ttsSupported) return;
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return;

  // Score voices to prioritize natural/neural Uzbek, Turkish (very smooth for Uzbek!), or crisp multilingual voices
  const scored = voices.map((v) => {
    const lang = (v.lang || "").toLowerCase();
    const name = (v.name || "").toLowerCase();
    let score = 0;

    if (lang.startsWith("uz")) score += 100;
    else if (lang.startsWith("tr")) score += 85;
    else if (lang.startsWith("az")) score += 80;
    else if (lang.startsWith("kk")) score += 75;
    else if (lang.startsWith("ru")) score += 50;
    else if (lang.startsWith("en")) score += 30;

    if (name.includes("natural") || name.includes("online")) score += 35;
    if (name.includes("google")) score += 20;
    if (name.includes("multilingual")) score += 18;
    if (name.includes("madina") || name.includes("sardor") || name.includes("emel") || name.includes("ahmet")) score += 25;

    return { voice: v, score };
  });

  scored.sort((a, b) => b.score - a.score);
  appState.ttsVoices = scored.map((item) => item.voice);

  if (!appState.ttsSelectedVoiceURI && appState.ttsVoices.length > 0) {
    appState.ttsSelectedVoiceURI = appState.ttsVoices[0].voiceURI;
  }

  populateVoiceDropdown();
}

function populateVoiceDropdown() {
  if (!dom.ttsVoiceSelect) return;
  dom.ttsVoiceSelect.innerHTML = "";

  if (!appState.ttsSupported || appState.ttsVoices.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Standart tizim ovozi";
    dom.ttsVoiceSelect.appendChild(opt);
    return;
  }

  const topVoices = appState.ttsVoices.slice(0, 24);
  topVoices.forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v.voiceURI;
    const cleanName = v.name.replace(/Microsoft |Google |Online \(Natural\) - /g, "").slice(0, 26);
    opt.textContent = `${cleanName} (${v.lang})`;
    if (v.voiceURI === appState.ttsSelectedVoiceURI) {
      opt.selected = true;
    }
    dom.ttsVoiceSelect.appendChild(opt);
  });
}

function getSelectedVoice() {
  if (!appState.ttsVoices.length) return null;
  return (
    appState.ttsVoices.find((v) => v.voiceURI === appState.ttsSelectedVoiceURI) ||
    appState.ttsVoices[0]
  );
}

function adaptTextForVoice(rawText, voiceLang) {
  let txt = String(rawText || "")
    // Remove Arabic script block so non-Arabic voices don't spell out characters awkwardly
    .replace(/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF۝]+/g, " ")
    .replace(/[“”«»"]/g, "")
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();

  const lang = (voiceLang || "").toLowerCase();

  if (lang.startsWith("tr")) {
    // Smooth Turkish phonetic mapping so Uzbek Latin words sound naturally melodic!
    txt = txt
      .replace(/o[‘'ʻ`]/gi, (m) => (m[0] === "O" ? "O" : "o"))
      .replace(/g[‘'ʻ`]/gi, (m) => (m[0] === "G" ? "Ğ" : "ğ"))
      .replace(/sh/gi, (m) => (m[0] === "S" ? "Ş" : "ş"))
      .replace(/ch/gi, (m) => (m[0] === "C" ? "Ç" : "ç"))
      .replace(/x/gi, (m) => (m[0] === "X" ? "H" : "h"))
      .replace(/q/gi, (m) => (m[0] === "Q" ? "K" : "k"))
      .replace(/[’'ʻ`]/g, "");
  } else if (!lang.startsWith("uz")) {
    txt = txt
      .replace(/o[‘'ʻ`]/gi, (m) => (m[0] === "O" ? "O" : "o"))
      .replace(/g[‘'ʻ`]/gi, (m) => (m[0] === "G" ? "G" : "g"))
      .replace(/[’'ʻ`]/g, "");
  }

  return txt;
}

function collectCurrentSpreadSpeechChunks(voiceLang) {
  const pages = appState.currentBookPages;
  if (!pages.length) return [];

  const spread = isDesktopSpread();
  const visiblePages = [pages[appState.currentPageIndex]];
  if (spread && appState.currentPageIndex + 1 < pages.length) {
    visiblePages.push(pages[appState.currentPageIndex + 1]);
  }

  const rawSegments = [];
  visiblePages.forEach((p) => {
    if (!p) return;
    if (p.chapter) rawSegments.push(p.chapter);
    if (p.heading) rawSegments.push(p.heading);
    if (Array.isArray(p.paragraphs)) {
      p.paragraphs.forEach((para) => rawSegments.push(para));
    }
    if (p.quote) rawSegments.push(p.quote);
  });

  // Split long paragraphs into natural sentence chunks (prevents browser 15s TTS timeout)
  const chunks = [];
  rawSegments.forEach((seg) => {
    const cleaned = adaptTextForVoice(seg, voiceLang);
    if (!cleaned) return;
    const sentences = cleaned.match(/[^.!?]+[.!?]*/g) || [cleaned];
    sentences.forEach((s) => {
      const trimmed = s.trim();
      if (trimmed.length > 1) chunks.push(trimmed);
    });
  });

  return chunks;
}

function updateTTSButtonsUI() {
  if (dom.ttsPlayBtn) {
    dom.ttsPlayBtn.disabled = !appState.ttsSupported;
  }
  if (dom.ttsPauseBtn) {
    dom.ttsPauseBtn.disabled = !appState.ttsPlaying;
  }
  if (dom.ttsStopBtn) {
    dom.ttsStopBtn.disabled = !appState.ttsPlaying && !appState.ttsPaused;
  }
  if (dom.ttsPauseLabel) {
    dom.ttsPauseLabel.textContent = appState.ttsPaused ? "Davom ettirish" : "Pauza";
  }
}

function startTTSCurrentPage() {
  if (!appState.ttsSupported) {
    if (dom.ttsStatusText) {
      dom.ttsStatusText.textContent = "Brauzeringiz ovozli o‘qishni qo‘llamaydi";
    }
    return;
  }

  window.speechSynthesis.cancel();
  appState.ttsSessionId += 1;
  const sessionId = appState.ttsSessionId;

  const voice = getSelectedVoice();
  const voiceLang = voice ? voice.lang : "uz-UZ";
  const chunks = collectCurrentSpreadSpeechChunks(voiceLang);

  if (chunks.length === 0) {
    if (dom.ttsStatusText) dom.ttsStatusText.textContent = "O‘qish uchun matn topilmadi";
    return;
  }

  appState.ttsQueue = chunks;
  appState.ttsQueuePos = 0;
  appState.ttsPlaying = true;
  appState.ttsPaused = false;
  updateTTSButtonsUI();

  if (dom.ttsStatusText) {
    dom.ttsStatusText.textContent = "Ovozli o‘qish boshlandi...";
  }

  speakNextChunk(sessionId, voice);
}

function speakNextChunk(sessionId, voice) {
  if (sessionId !== appState.ttsSessionId || !appState.ttsPlaying) return;

  if (appState.ttsQueuePos >= appState.ttsQueue.length) {
    // Finished reading current page/spread
    const step = isDesktopSpread() ? 2 : 1;
    const hasMore = appState.currentPageIndex + step < appState.currentBookPages.length;

    if (appState.ttsAutoFlip && hasMore && !dom.readerModal.hidden) {
      if (dom.ttsStatusText) {
        dom.ttsStatusText.textContent = "Keyingi sahifaga o‘tilmoqda...";
      }
      setTimeout(() => {
        if (sessionId === appState.ttsSessionId && appState.ttsPlaying) {
          turnBookPage("next", true);
        }
      }, 650);
    } else {
      appState.ttsPlaying = false;
      appState.ttsPaused = false;
      updateTTSButtonsUI();
      if (dom.ttsStatusText) {
        dom.ttsStatusText.textContent = hasMore ? "Sahifa o‘qib bo‘lindi" : "Kitob to‘liq o‘qib bo‘lindi";
      }
    }
    return;
  }

  const textChunk = appState.ttsQueue[appState.ttsQueuePos];
  const utterance = new SpeechSynthesisUtterance(textChunk);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = "uz-UZ";
  }
  utterance.rate = appState.ttsRate;
  utterance.pitch = 1.02;

  utterance.onstart = () => {
    if (sessionId !== appState.ttsSessionId) return;
    if (dom.ttsStatusText) {
      dom.ttsStatusText.textContent = `O‘qilmoqda (${appState.ttsQueuePos + 1}/${appState.ttsQueue.length}) • ${appState.ttsRate}x`;
    }
  };

  utterance.onend = () => {
    if (sessionId !== appState.ttsSessionId || !appState.ttsPlaying) return;
    appState.ttsQueuePos += 1;
    speakNextChunk(sessionId, voice);
  };

  utterance.onerror = (ev) => {
    if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
    if (sessionId !== appState.ttsSessionId) return;
    appState.ttsQueuePos += 1;
    speakNextChunk(sessionId, voice);
  };

  window.speechSynthesis.speak(utterance);
}

function togglePauseTTS() {
  if (!appState.ttsSupported || !appState.ttsPlaying) return;

  if (appState.ttsPaused) {
    window.speechSynthesis.resume();
    appState.ttsPaused = false;
    if (dom.ttsStatusText) dom.ttsStatusText.textContent = "O‘qish davom etmoqda...";
  } else {
    window.speechSynthesis.pause();
    appState.ttsPaused = true;
    if (dom.ttsStatusText) dom.ttsStatusText.textContent = "Pauza qilindi";
  }
  updateTTSButtonsUI();
}

function stopTTS() {
  appState.ttsSessionId += 1;
  appState.ttsPlaying = false;
  appState.ttsPaused = false;
  appState.ttsQueue = [];
  appState.ttsQueuePos = 0;

  if (appState.ttsSupported) {
    window.speechSynthesis.cancel();
  }
  updateTTSButtonsUI();
  if (dom.ttsStatusText) {
    dom.ttsStatusText.textContent = "Ovozli mutolaa tayyor";
  }
}

/* --------------------------------------------------------------------------
   HODISALARNI (EVENT LISTENERS) ULASH VA ISHGA TUSHIRISH
   -------------------------------------------------------------------------- */
function applyReaderTheme(theme) {
  const valid = ["paper", "sepia", "dark"].includes(theme) ? theme : "paper";
  appState.readerTheme = valid;
  if (dom.readerShell) {
    dom.readerShell.setAttribute("data-reader-theme", valid);
  }
  document.querySelectorAll(".theme-chip").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-rtheme") === valid);
  });
  safeWriteStorage(STORAGE_KEYS.READER_THEME, valid);
}

function applyReaderFontSize(size) {
  const clamped = Math.max(14, Math.min(24, size));
  appState.fontSize = clamped;
  if (dom.readerShell) {
    dom.readerShell.style.setProperty("--reader-font-size", `${clamped}px`);
  }
  if (dom.fontSizeLabel) {
    dom.fontSizeLabel.textContent = `${clamped}px`;
  }
  safeWriteStorage(STORAGE_KEYS.FONT_SIZE, clamped);
}

function bindEvents() {
  // Site Theme Toggle
  if (dom.siteThemeToggle) {
    dom.siteThemeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applySiteTheme(current === "dark" ? "light" : "dark");
    });
  }

  // Continue Reading button
  if (dom.continueReadingBtn) {
    dom.continueReadingBtn.addEventListener("click", () => {
      if (appState.lastBookId) {
        openBookReader(appState.lastBookId);
      }
    });
  }

  // Qur'oni Karim Hero CTAs
  if (dom.quranReadBtn) {
    dom.quranReadBtn.addEventListener("click", () => openBookReader(1));
  }
  if (dom.quranAudioBtn) {
    dom.quranAudioBtn.addEventListener("click", () => openBookReader(1, undefined, true));
  }

  document.querySelectorAll(".surah-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const pageIdx = Number(chip.getAttribute("data-quran-page")) || 0;
      openBookReader(1, pageIdx);
    });
  });

  // Search Input & Clear
  if (dom.searchInput) {
    dom.searchInput.addEventListener("input", () => {
      appState.searchQuery = dom.searchInput.value;
      appState.currentCatalogPage = 1;
      appState.visibleLimit = appState.pageSize;
      if (dom.clearSearchBtn) {
        dom.clearSearchBtn.hidden = appState.searchQuery.length === 0;
      }
      renderCatalog();
    });
  }

  if (dom.clearSearchBtn && dom.searchInput) {
    dom.clearSearchBtn.addEventListener("click", () => {
      dom.searchInput.value = "";
      appState.searchQuery = "";
      dom.clearSearchBtn.hidden = true;
      appState.currentCatalogPage = 1;
      appState.visibleLimit = appState.pageSize;
      renderCatalog();
      dom.searchInput.focus();
    });
  }

  // Sort Select
  if (dom.sortSelect) {
    dom.sortSelect.addEventListener("change", () => {
      appState.sortBy = dom.sortSelect.value;
      appState.currentCatalogPage = 1;
      appState.visibleLimit = appState.pageSize;
      renderCatalog();
    });
  }

  // Reset Filters
  if (dom.resetFiltersBtn) {
    dom.resetFiltersBtn.addEventListener("click", () => {
      appState.activeCategory = "Barchasi";
      appState.searchQuery = "";
      appState.sortBy = "default";
      appState.currentCatalogPage = 1;
      appState.visibleLimit = appState.pageSize;
      if (dom.searchInput) dom.searchInput.value = "";
      if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = true;
      if (dom.sortSelect) dom.sortSelect.value = "default";
      renderCategories();
      renderCatalog();
    });
  }

  // Load More
  if (dom.loadMoreBtn) {
    dom.loadMoreBtn.addEventListener("click", () => {
      appState.visibleLimit += appState.pageSize;
      renderCatalog();
    });
  }

  // Reader Close
  if (dom.readerCloseBtn) dom.readerCloseBtn.addEventListener("click", closeBookReader);
  if (dom.readerBackdrop) dom.readerBackdrop.addEventListener("click", closeBookReader);

  // Page Navigation Buttons
  if (dom.prevPageBtn) dom.prevPageBtn.addEventListener("click", () => turnBookPage("prev"));
  if (dom.nextPageBtn) dom.nextPageBtn.addEventListener("click", () => turnBookPage("next"));
  if (dom.mobilePrevBtn) dom.mobilePrevBtn.addEventListener("click", () => turnBookPage("prev"));
  if (dom.mobileNextBtn) dom.mobileNextBtn.addEventListener("click", () => turnBookPage("next"));

  // Chapter Select Jump
  if (dom.chapterSelect) {
    dom.chapterSelect.addEventListener("change", () => {
      const idx = Number(dom.chapterSelect.value) || 0;
      jumpToPageIndex(idx);
    });
  }

  // Font Size Controls
  if (dom.fontDecBtn) dom.fontDecBtn.addEventListener("click", () => applyReaderFontSize(appState.fontSize - 1));
  if (dom.fontIncBtn) dom.fontIncBtn.addEventListener("click", () => applyReaderFontSize(appState.fontSize + 1));

  // Reader Theme Switcher
  document.querySelectorAll(".theme-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      applyReaderTheme(chip.getAttribute("data-rtheme"));
    });
  });

  // Keyboard Navigation inside Reader
  document.addEventListener("keydown", (e) => {
    if (!dom.readerModal || dom.readerModal.hidden) return;
    if (e.key === "Escape") {
      closeBookReader();
    } else if (e.key === "ArrowLeft") {
      turnBookPage("prev");
    } else if (e.key === "ArrowRight") {
      turnBookPage("next");
    }
  });

  // Touch Swipe Navigation on Flipbook
  if (dom.flipbookViewport) {
    let touchStartX = 0;
    let touchStartY = 0;

    dom.flipbookViewport.addEventListener(
      "touchstart",
      (e) => {
        if (e.changedTouches && e.changedTouches.length > 0) {
          touchStartX = e.changedTouches[0].clientX;
          touchStartY = e.changedTouches[0].clientY;
        }
      },
      { passive: true }
    );

    dom.flipbookViewport.addEventListener(
      "touchend",
      (e) => {
        if (e.changedTouches && e.changedTouches.length > 0) {
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0) turnBookPage("next");
            else turnBookPage("prev");
          }
        }
      },
      { passive: true }
    );
  }

  // Responsive Resize Adjustment for 2-page vs 1-page spread
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (!dom.readerModal || dom.readerModal.hidden) return;
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      renderReaderPages();
    }, 150);
  });

  // TTS Controls
  if (dom.ttsPlayBtn) dom.ttsPlayBtn.addEventListener("click", startTTSCurrentPage);
  if (dom.ttsPauseBtn) dom.ttsPauseBtn.addEventListener("click", togglePauseTTS);
  if (dom.ttsStopBtn) dom.ttsStopBtn.addEventListener("click", stopTTS);

  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rate = parseFloat(btn.getAttribute("data-rate")) || 1;
      appState.ttsRate = rate;
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.toggle("active", b === btn));
      if (appState.ttsPlaying) {
        startTTSCurrentPage();
      }
    });
  });

  if (dom.ttsAutoFlip) {
    dom.ttsAutoFlip.addEventListener("change", () => {
      appState.ttsAutoFlip = dom.ttsAutoFlip.checked;
    });
  }

  if (dom.ttsVoiceSelect) {
    dom.ttsVoiceSelect.addEventListener("change", () => {
      appState.ttsSelectedVoiceURI = dom.ttsVoiceSelect.value;
      if (appState.ttsPlaying) {
        startTTSCurrentPage();
      }
    });
  }

  if (appState.ttsSupported && "onvoiceschanged" in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = loadTTSVoices;
  }

  window.addEventListener("beforeunload", () => {
    if (appState.ttsSupported) {
      window.speechSynthesis.cancel();
    }
  });
}

function initApp() {
  // Restore persisted settings
  appState.bookmarks = safeReadStorage(STORAGE_KEYS.BOOKMARKS, {});
  appState.lastBookId = safeReadStorage(STORAGE_KEYS.LAST_BOOK, null);
  applySiteTheme(safeReadStorage(STORAGE_KEYS.SITE_THEME, "light"));
  applyReaderTheme(safeReadStorage(STORAGE_KEYS.READER_THEME, "paper"));
  applyReaderFontSize(safeReadStorage(STORAGE_KEYS.FONT_SIZE, 17));

  // Set book counts
  if (dom.headerBookCount) dom.headerBookCount.textContent = String(BOOKS_DATA.length);
  if (dom.statTotalBooks) dom.statTotalBooks.textContent = String(BOOKS_DATA.length);

  // Set Qur'oni Karim hero cover with SVG/Canvas fallback
  const quranBook = BOOKS_DATA.find((b) => b.isQuran);
  if (dom.quranHeroImg && quranBook) {
    attachCoverWithFallback(dom.quranHeroImg, quranBook);
  }

  updateContinueReadingButton();
  renderCategories();
  renderCatalog();
  loadTTSVoices();
  updateTTSButtonsUI();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", initApp);
