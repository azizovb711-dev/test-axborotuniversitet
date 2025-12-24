// 101 ta test ma'lumotlari
const testData = [
    {
        question: "1. Zamonaviy axborot texnologiyalari san'at va madaniyat sohasida qanday rol o'ynaydi?",
        options: [
            "Faqat qo'shimcha vositadir",
            "Ijodiy va tarbiyaviy jarayonlarning ajralmas qismiga aylandi",
            "Faqat kitoblarni skanerlash uchun ishlatiladi",
            "San'atni an'anaviy usullarda saqlash uchun"
        ],
        correct: 1
    },
    {
        question: "2. 'Multimedia' tushunchasi nima degani?",
        options: [
            "Faqat video fayllar",
            "Matn, tasvir, ovoz va videoning yagona formatdagi birikmasi",
            "Faqat audio fayllar",
            "Faqat rasmlar to'plami"
        ],
        correct: 1
    },
    {
        question: "3. Bulutga asoslangan platformalarning asosiy afzalligi nima?",
        options: [
            "Faqat ma'lumotlarni o'chirish",
            "Real vaqt rejimida loyihalarni saqlash, almashish va hamkorlik qilish",
            "Internet tezligini pasaytirish",
            "Faqat bir kishiga ishlash imkoniyati"
        ],
        correct: 1
    },
    {
        question: "4. Virtual va kengaytirilgan reallik texnologiyalari qayerda qo'llaniladi?",
        options: [
            "Faqat o'yinlar uchun",
            "Virtual muzey ekskursiyalari va immersiv hikoyalarda",
            "Faqat matematik hisob-kitoblar uchun",
            "Ish stollarini tartibga solish uchun"
        ],
        correct: 1
    },
    {
        question: "5. Sun'iy intellekt san'at sohasida qanday qo'llaniladi?",
        options: [
            "Faqat ma'lumotlarni saqlash uchun",
            "Generativ san'at va madaniy ma'lumotlarni tahlil qilish",
            "Faqat printerlarni boshqarish uchun",
            "San'at asarlarini bo'yash uchun"
        ],
        correct: 1
    },
    {
        question: "6. 'Mediasavodxonlik' deganda nima tushuniladi?",
        options: [
            "Faqat televizor ko'rish ko'nikmasi",
            "Turli shakldagi media kontentni tahlil qilish, baholash va yaratish qobiliyati",
            "Faqat gazeta o'qish",
            "Radio tinglash mahorati"
        ],
        correct: 1
    },
    {
        question: "7. Mualliflik huquqini himoya qilishda qanday vosita qo'llaniladi?",
        options: [
            "Faqat qonuniy choralar",
            "Creative Commons litsenziyalari",
            "Faqat maxfiylik",
            "Shifrlash usullari"
        ],
        correct: 1
    },
    {
        question: "8. Raqamli ta'lim resurslarining asosiy afzalligi nima?",
        options: [
            "Faqat arzon narx",
            "Moslashuvchanlik va global kirish imkoniyati",
            "Faqat oflayn ishlash",
            "Cheklangan kontent"
        ],
        correct: 1
    },
    {
        question: "9. Elektron kutubxonalarning qanday turlari mavjud?",
        options: [
            "Faqat universitet kutubxonalari",
            "Institutsional omborlar, jamoat kutubxonalari, ixtisoslashgan kutubxonalar",
            "Faqat shaxsiy kutubxonalar",
            "Faqat kitob do'konlari"
        ],
        correct: 1
    },
    {
        question: "10. Ommaviy onlayn kurslarni tanlashda qaysi mezon muhim?",
        options: [
            "Faqat kurs narxi",
            "Kurs mazmuni, talaba tajribasi va natijalari",
            "Faqat platforma rangi",
            "Faqat dars davomiyligi"
        ],
        correct: 1
    },
    {
        question: "11. Matnga ko'ra, shaxsiy va professional hujjatlarni yaratish uchun eng keng tarqalgan matn protsessori qaysi?",
        options: [
            "Google Docs",
            "Scrivener",
            "LaTeX",
            "Microsoft Word"
        ],
        correct: 3
    },
    {
        question: "12. Qaysi dastur guruh loyihalari va masofaviy jamoaviy ish uchun ideal hisoblanadi, chunki u real vaqt rejimida hamkorlik qilish imkonini beradi?",
        options: [
            "Microsoft Word",
            "Google Docs",
            "Scrivener",
            "LaTeX"
        ],
        correct: 1
    },
    {
        question: "13. Matnga ko'ra, Scrivener dasturi qanday loyihalar uchun juda mos keladi?",
        options: [
            "Oddiy xatlar yozish",
            "Qisqa, norasmiy eslatmalar",
            "Roman yoki dissertatsiya kabi uzun va murakkab yozish loyihalari",
            "Real vaqt rejimida hamkorlikda tahrirlash"
        ],
        correct: 2
    },
    {
        question: "14. Qaysi dastur asosan texnik va ilmiy hujjatlar uchun ishlatiladi va yuqori sifatli tipografiyasi bilan mashhur?",
        options: [
            "Google Docs",
            "Microsoft Word",
            "Scrivener",
            "LaTeX"
        ],
        correct: 3
    },
    {
        question: "15. Matnda san'at va madaniyat sohasida Microsoft Word ning asosiy qo'llanilishidan biri qaysi sifatida ko'rsatilgan?",
        options: [
            "Murakkab maketli ko'rgazma kataloglarini yaratish",
            "San'atkor bayonotlari va loyiha takliflarini yozish",
            "Ko'p fayllarni o'z ichiga olgan katta tadqiqot loyihalarini boshqarish",
            "Maqolalarni real vaqt rejimida hamkorlikda yozish"
        ],
        correct: 1
    },
    {
        question: "16. Word va Google Docs dagi qaysi funksiya bir nechta ishtirokichlarga o'zgartirishlarni muhokama qilish va taklif qilish imkonini beradi?",
        options: [
            "Versiyalar tarixi",
            "Sharhlash funksiyasi",
            "Corkboard",
            "O'rnatilgan uslublar"
        ],
        correct: 1
    },
    {
        question: "17. Matnga ko'ra, hujjatning izchilligi va vizual jozibadorligini sezilarli oshirishga nima yordam beradi?",
        options: [
            "Katta shrift o'lchamidan foydalanish",
            "Video kliplarni kiritish",
            "Uslublardan foydalanish",
            "Juda uzun paragraflar yozish"
        ],
        correct: 2
    },
    {
        question: "18. Google Docs kabi dasturlardagi 'Versiyalar tarixi' funksiyasining asosiy foydasi nima?",
        options: [
            "Bu professional tipografiyani avtomatik ravishda yaratadi",
            "Bu vaqt o'tishi bilan kiritilgan o'zgarishlarni kuzatishga va kerak bo'lsa oldingi versiyalarga qaytishga imkon beradi",
            "Bu tadqiqot materiallari va eslatmalarni bitta joyda tashkil qilishga yordam beradi",
            "Bu hujjatga rasmlarni qo'shishning eng yaxshi usulidir"
        ],
        correct: 1
    },
    {
        question: "19. Hujjatga raqamli tarqatish uchun rasmlarni qo'shganda, qulaylik uchun nima qo'shish kerak?",
        options: [
            "Maxsus uslub",
            "Muqobil matn",
            "Video tavsifi",
            "Izoh"
        ],
        correct: 1
    },
    {
        question: "20. Hamkorlikdagi loyihalarda Microsoft Word dagi 'O'zgarishlarni kuzatish' funksiyasi foydalanuvchilarga nima qilish imkonini beradi?",
        options: [
            "Audio kliplarni muammosiz birlashtirish",
            "O'rnatilgan media fayl hajmini boshqarish",
            "Hamkorlarning tahrirlari va sharhlarini osonlikcha kuzatish",
            "Jurnalga o'xshash ko'rinish uchun ustunli maketlar yaratish"
        ],
        correct: 2
    },
    {
        question: "21. Google Drive foydalanuvchilarga qancha bepul xotira maydonini taqdim etadi?",
        options: [
            "5 Gb",
            "10 Gb",
            "15 Gb",
            "25 Gb"
        ],
        correct: 2
    },
    {
        question: "22. Google Drive'da yangi fayl yaratish uchun qaysi tugmadan foydalaniladi?",
        options: [
            "'Yuklash'",
            "'Yangi'",
            "'Qidirish'",
            "'Ulashish'"
        ],
        correct: 1
    },
    {
        question: "23. Google Drive'dagi fayllarni turli loyihalar bo'yicha guruhlash va tartibga solishning asosiy usuli qanday?",
        options: [
            "Fayllarga yulduzcha qo'yish",
            "Papkalardan foydalanish",
            "Fayl nomini o'zgartirish",
            "Ranglarni belgilash"
        ],
        correct: 1
    },
    {
        question: "24. Agar siz faylni boshqalar bilan shunday baham ko'rmoqchi bo'lsangizki, ular uni faqat ko'rishi mumkin bo'lsin, ammo tahrir qilolmasin, qaysi ruxsat darajasini tanlashingiz kerak?",
        options: [
            "Muharrir",
            "Sharhlovchi",
            "Tomoshabin",
            "Egasi"
        ],
        correct: 2
    },
    {
        question: "25. Google Docs-da bir nechta odam bir vaqtning o'zida bir hujjat ustida ishlash qobiliyati qanday nomlanadi?",
        options: [
            "Versiya Tarixi",
            "Oflayn Kirish",
            "Real Vaqt Rejimida Hamkorlik",
            "Faylni Eksport Qilish"
        ],
        correct: 2
    },
    {
        question: "26. Agar siz noto'g'ri o'zgartirish kiritgan bo'lsangiz yoki hujjatning avvalgi holatiga qaytmoqchi bo'lsangiz, qaysi funksiyadan foydalanishingiz mumkin?",
        options: [
            "Yulduzchali fayllar",
            "Havola orqali ulashish",
            "Versiya Tarixi",
            "Papka yaratish"
        ],
        correct: 2
    },
    {
        question: "27. Internetga ulanmasdan fayllarni ko'rish va tahrir qilish imkoniyati qanday nomlanadi?",
        options: [
            "Real Vaqt Rejimida Hamkorlik",
            "Oflayn Kirish",
            "Fayllarni Qidirish",
            "Xavfsiznikni Sozlash"
        ],
        correct: 1
    },
    {
        question: "28. Hisobingiz xavfsizligini oshirish va fayllaringizni qo'shimcha himoya qilish uchun qanday funksiyani yoqish tavsiya etiladi?",
        options: [
            "Yulduzcha qo'yish",
            "Fayl nomini o'zgartirish",
            "Ikki Faktorli Autentifikatsiya",
            "Sharh qoldirish"
        ],
        correct: 2
    },
    {
        question: "29. Google Drive'dan qaysi elektron pochta xizmati bilan uzluksiz integratsiyalashgan?",
        options: [
            "Outlook",
            "Yahoo Mail",
            "Gmail",
            "ProtonMail"
        ],
        correct: 2
    },
    {
        question: "30. Faylga tez-tez kirish uchun uni qayerda belgilab qo'yish mumkin?",
        options: [
            "'Yangi' bo'limida",
            "'Yuklash' bo'limida",
            "'Yulduzchali' bo'limida",
            "'Versiya tarixi'da"
        ],
        correct: 2
    },
    {
        question: "31. Qaysi platforma 'sudrab olib tashlash' interfeysi va keng ko'lamli shablonlari bilan dizayn jarayonini soddalashtiruvchi mashhur onlayn dizayn vositasi hisoblanadi?",
        options: [
            "Microsoft PowerPoint",
            "Prezi",
            "Canva",
            "Adobe Premiere Pro"
        ],
        correct: 2
    },
    {
        question: "32. Taqdimotda matn, rasm yoki videoning slaydda qanday paydo bo'lishini yoki yo'qolishini boshqaradigan vizual effektlar qanday nomlanadi?",
        options: [
            "Giperhavolalar",
            "Animatsiyalar",
            "Infografika",
            "Navigatsiya menyulari"
        ],
        correct: 1
    },
    {
        question: "33. Qaysi vositaning asosiy afzalliklaridan biri bu foydalanuvchilarga chiziqli emas, balki kattalashtiriladigan tuvalda ishlash imkoniyatini berishidir?",
        options: [
            "Google Slides",
            "Microsoft Publisher",
            "Prezi",
            "AutoPlay Media Studio"
        ],
        correct: 2
    },
    {
        question: "34. Murakkab ma'lumotlarni vizual va oson hazm qilinadigan formatda taqdim etishning kuchli usuli qanday nomlanadi?",
        options: [
            "Animatsiya",
            "Giperhavola",
            "Infografika",
            "Audio"
        ],
        correct: 2
    },
    {
        question: "35. Taqdimotning turli bo'limlari yoki tashqi veb-saytlar o'rtasida muammosiz navigatsiyani ta'minlovchi interaktiv element qaysi?",
        options: [
            "Animatsiya",
            "Giperhavola",
            "Fon musiqasi",
            "Shrift"
        ],
        correct: 1
    },
    {
        question: "36. Qaysi dasturiy ta'minot, asosan, CD/DVD asosida mustaqil ishlaydigan interaktiv taqdimotlar va ilovalar yaratish uchun mo'ljallangan?",
        options: [
            "Canva",
            "Microsoft PowerPoint",
            "AutoPlay Media Studio",
            "Google Slides"
        ],
        correct: 2
    },
    {
        question: "37. Matnga yoki ob'ektga giperhavola qo'shish orqali tinglovchilarni onlayn so'rov yoki fikr-mulohaza shakliga yo'naltirish qanday interaktivlikni yaratadi?",
        options: [
            "Vizual hikoya qilish",
            "Real vaqtda hamkorlik",
            "Tomoshabinlar ishtiroki",
            "Ma'lumotlarni vizualizatsiya qilish"
        ],
        correct: 2
    },
    {
        question: "38. Multimedia elementlarini taqdimotga kiritayotganda, quyidagilardan qaysi biriga e'tibor berish eng muhim emas?",
        options: [
            "Elementning aniq maqsadi",
            "Yuqori sifat",
            "Fayl hajmini boshqarish",
            "Elementning eng yangi bo'lgani"
        ],
        correct: 3
    },
    {
        question: "39. Tashrif qog'ozlari yoki bukletlarni zamonaviy va interaktiv qilish uchun ularga qanday elementni qo'shish tavsiya etiladi?",
        options: [
            "Juda ko'p matn",
            "Kichik shrift o'lchami",
            "QR kod",
            "Faqat qora va oq ranglar"
        ],
        correct: 2
    },
    {
        question: "40. Bir nechta foydalanuvchilarning bir vaqtning o'zida bir hujjat yoki dizayn ustida ishlash imkoniyati qanday nomlanadi?",
        options: [
            "Animatsiya",
            "Multimedia integratsiyasi",
            "Real vaqt rejimida hamkorlik",
            "Mustaqil ilova"
        ],
        correct: 2
    },
    {
        question: "41. Canva dasturi bilan ishlashni boshlash uchun nima qilish kerak?",
        options: [
            "Dasturni kompyuterga yuklab olish",
            "Veb-saytga tashrif buyurib, hisob yaratish",
            "Faqat premium versiyasini sotib olish",
            "Dizayn bo'yicha kursni tamomlash"
        ],
        correct: 1
    },
    {
        question: "42. Canva interfeysining qaysi qismi oldindan tayyorlangan shablonlarni qidirish uchun ishlatiladi?",
        options: [
            "Chap tarafdagi asboblar paneli",
            "Yuqori qismdagi qidiruv paneli",
            "Markazdagi tuval",
            "Yuklab olish tugmasi"
        ],
        correct: 1
    },
    {
        question: "43. Flyer yaratishning birinchi qadami odatda nima?",
        options: [
            "O'zingizning rasmingizni yuklash",
            "Matn effektlarini qo'llash",
            "Mavzuga mos shablon tanlash",
            "Dizaynni darhol chop etish"
        ],
        correct: 2
    },
    {
        question: "44. Canva-da shablonni o'zgartirishda, shablon matnini o'zgartirish uchun nima qilish kerak?",
        options: [
            "Yangi matn qutisi qo'shish",
            "Matn elementini bosib, yangi matnni kiritish",
            "Dizaynni qayta boshlash",
            "Faqat shrift o'lchamini o'zgartirish"
        ],
        correct: 1
    },
    {
        question: "45. Buklet nima uchun flyer-dan farq qiladi?",
        options: [
            "U faqat rangli bo'ladi",
            "Unda batafsil ma'lumot va ko'p sahifalar bo'ladi",
            "Uni faqat chop etish mumkin",
            "Unda hech qanday rasmlar bo'lmaydi"
        ],
        correct: 1
    },
    {
        question: "46. Dizaynga o'zingizning suratingizni qo'shish uchun Canva-ning qaysi bo'limidan foydalaniladi?",
        options: [
            "'Matn'",
            "'Elementlar'",
            "'Yuklashlar'",
            "'Fon'"
        ],
        correct: 2
    },
    {
        question: "47. Piktogramma, chiziq yoki mavhum shakllar kabi dizayn elementlari qayerdan topiladi?",
        options: [
            "'Yuklashlar' yorlig'i ostida",
            "'Elementlar' yorlig'i ostida",
            "'Shablonlar' yorlig'i ostida",
            "Faqat premium versiyada"
        ],
        correct: 1
    },
    {
        question: "48. Agar flyer yoki bukletni chop etish uchun tayyorlamoqchi bo'lsangiz, qaysi fayl formatini tanlash tavsiya etiladi?",
        options: [
            "PNG",
            "JPEG",
            "PDF Print",
            "GIF"
        ],
        correct: 2
    },
    {
        question: "49. Agar dizaynni elektron pochta orqali yoki ijtimoiy tarmoqlarda ulashmoqchi bo'lsangiz, qaysi fayl formati qulay?",
        options: [
            "PDF Print",
            "PNG yoki JPEG",
            "Faqat Canva formatida",
            "DOCX"
        ],
        correct: 1
    },
    {
        question: "50. Matn elementiga soya yoki ko'tarilgan kabi vizual effektlarni qo'shish uchun qanday amal bajariladi?",
        options: [
            "Matnni ikki marta bosish",
            "Yuqori asboblar panelidagi 'Effektlar' tugmasidan foydalanish",
            "Yangi shablon tanlash",
            "Faqat rangni o'zgartirish"
        ],
        correct: 1
    },
    {
        question: "51. Prezi ning an'anaviy slayd-shou vositalaridan asosiy farqi nima?",
        options: [
            "Faqat matn bilan ishlaydi",
            "Kattalashtirish va chiziqli bo'lmagan hikoya qilish imkoniyati",
            "Faqat rasmlarni joylashtirish mumkin",
            "Unda slaydlar soni cheklangan"
        ],
        correct: 1
    },
    {
        question: "52. Prezi da taqdimotning asosiy ish maydoni qanday nomlanadi?",
        options: [
            "Slayd",
            "Yo'l",
            "Tuval",
            "Ramka"
        ],
        correct: 2
    },
    {
        question: "53. Prezi da kontentni guruhlash va masshtab o'tishlarini boshqarish uchun nimalardan foydalaniladi?",
        options: [
            "Shriftlar",
            "Ramkalar",
            "Fon musiqasi",
            "Matn maydonchalari"
        ],
        correct: 1
    },
    {
        question: "54. Prezi da taqdimotning mantiqiy ketma-ketligini belgilash uchun qaysi vosita ishlatiladi?",
        options: [
            "Tasvirlar",
            "Yo'lni tahrirlash",
            "Shakllar",
            "Ranglar"
        ],
        correct: 1
    },
    {
        question: "55. Prezi ga o'zingizning kompyuteringizdagi videoni qanday qo'shish mumkin?",
        options: [
            "'Qo'shish' tugmasi orqali video yuklash",
            "Faqat YouTube dan joylashtirish mumkin",
            "Videoni matnga aylantirish",
            "Prezi da video qo'shish imkoni yo'q"
        ],
        correct: 0
    },
    {
        question: "56. Prezi da butun taqdimot uchun fon musiqasi qo'shish qanday amalga oshiriladi?",
        options: [
            "'Qo'shish' bo'limidan 'Audio' ni tanlash",
            "Matnga musiqa nomini yozish",
            "Rasmlarga musiqa bog'lash",
            "Faqat tashqi ilova orqali"
        ],
        correct: 0
    },
    {
        question: "57. Prezi taqdimotini Internetga ulanmasdan ijro etish uchun nima qilish kerak?",
        options: [
            "Uni 'Portable Prezi' sifatida yuklab olish",
            "Uni faqat onlayn ko'rish mumkin",
            "Barcha rasmlarni olib tashlash",
            "Matnni kamaytirish"
        ],
        correct: 0
    },
    {
        question: "58. Prezi da yangi taqdimotni tez boshlashning qulay usuli qaysi?",
        options: [
            "Boshqa dasturdan nusxa ko'chirish",
            "Shablondan foydalanish",
            "Faqat boshqa foydalanuvchilarning taqdimotlarini o'zgartirish",
            "Dastur kodini o'zgartirish"
        ],
        correct: 1
    },
    {
        question: "59. Taqdimotni tomoshabinlarga ko'rsatishdan oldin nima qilish tavsiya etiladi?",
        options: [
            "Hech narsa, to'g'ridan-to'g'ri ko'rsatish kerak",
            "'Present' tugmasi bilan oldindan ko'rib chiqish",
            "Uni chop etib olish",
            "Faqat birinchi slaydni tekshirish"
        ],
        correct: 1
    },
    {
        question: "60. Prezi interfeysining qaysi qismi ramka, matn va shakl kabi elementlarni qo'shish imkoniyatini beradi?",
        options: [
            "Yuqori qismdagi qidiruv paneli",
            "Chap tomondagi asboblar paneli",
            "Faqat 'Yuklab olish' tugmasi",
            "Foydalanuvchi sozlamalari"
        ],
        correct: 1
    },
    {
        question: "61. Google Drive nima?",
        options: [
            "Kompyuterdagi mahalliy fayl papkasi",
            "Internet orqali fayllarni saqlash va ularga kirish imkoniyatini beruvchi bulutli xizmat",
            "Faqat elektron jadvallar yaratish dasturi",
            "Videolar uchun maxsus tahrirlash dasturi"
        ],
        correct: 1
    },
    {
        question: "62. Google Drive-da yangi fayl yoki papka yaratish uchun qaysi tugmadan foydalaniladi?",
        options: [
            "'Qidirish'",
            "'Yangi'",
            "'Men bilan baham ko'rilgan'",
            "'Axlat qutisi'"
        ],
        correct: 1
    },
    {
        question: "63. Agar siz faylni boshqalar bilan shunday baham ko'rmoqchi bo'lsangizki, ular uni faqat ko'rishi mumkin bo'lsin, ammo tahrir qilolmasin, qanday ruxsat berasiz?",
        options: [
            "Tahrirlovchi",
            "Sharhlovchi",
            "Ko'ruvchi",
            "Egasi"
        ],
        correct: 2
    },
    {
        question: "64. Google Docs-da bir nechta odam bir vaqtning o'zida bir hujjat ustida ishlash qobiliyati qanday nomlanadi?",
        options: [
            "Ovoz bilan yozish",
            "Versiya tarixi",
            "Real vaqt rejimida hamkorlik",
            "Faylni yuklab olish"
        ],
        correct: 2
    },
    {
        question: "65. Agar siz noto'g'ri o'zgartirish kiritgan bo'lsangiz yoki hujjatning avvalgi holatiga qaytmoqchi bo'lsangiz, qaysi funksiyadan foydalanasiz?",
        options: [
            "Qidirish va almashtirish",
            "Versiya tarixi",
            "Ovoz bilan yozish",
            "Taklif rejimi"
        ],
        correct: 1
    },
    {
        question: "66. Google Docs-da matnga rasm qo'shish uchun qaysi menyu bandidan foydalaniladi?",
        options: [
            "Tahrir > Barchasini tanlash",
            "Ko'rinish > Tasvir",
            "Qo'shish > Rasm",
            "Asboblar > Sozlashlar"
        ],
        correct: 2
    },
    {
        question: "67. Google Docs-ning qaysi funksiyasi so'zlaringizni mikrofon orqali qabul qilib, avtomatik ravishda matnga aylantiradi?",
        options: [
            "Taklif rejimi",
            "Tarjima",
            "Ovoz bilan yozish",
            "Grammatik tekshirish"
        ],
        correct: 2
    },
    {
        question: "68. Google Docs hujjatini Microsoft Word formatida saqlab olish uchun qanday amal bajariladi?",
        options: [
            "Fayl > Nusxa olish",
            "Fayl > Nomi bilan saqlash",
            "Fayl > Yuklab olish > Microsoft Word",
            "Fayl > Chop etish"
        ],
        correct: 2
    },
    {
        question: "69. Google Drive interfeysidagi 'Men bilan baham ko'rilgan' bo'limi nima uchun ishlatiladi?",
        options: [
            "Faqat o'chirilgan fayllarni ko'rish uchun",
            "Boshqalar siz bilan baham ko'rgan fayllarni ko'rish uchun",
            "Yangi fayl yaratish uchun",
            "Faqat shaxsiy fayllarni saqlash uchun"
        ],
        correct: 1
    },
    {
        question: "70. Google Docs-da boshqa veb-saytga havola qo'shish uchun qaysi menyu bandi ishlatiladi?",
        options: [
            "Format > Matn",
            "Qo'shish > Havola",
            "Tahrir > Izoh",
            "Ko'rinish > Rejim"
        ],
        correct: 1
    },
    {
        question: "71. PowerPoint taqdimotini interaktiv va chiziqli bo'lmagan qilish uchun qanday vosita qo'llaniladi?",
        options: [
            "Matn formatlash",
            "Rasmlar qo'shish",
            "Giperhavolalar",
            "Fon rangini o'zgartirish"
        ],
        correct: 2
    },
    {
        question: "72. PowerPoint-da giperhavola qaysi menyu yorlig'i orqali qo'shiladi?",
        options: [
            "Dizayn",
            "Ko'rinish",
            "Animatsiya",
            "Qo'shish"
        ],
        correct: 3
    },
    {
        question: "73. Giperhavola orqali quyidagilarning qaysi biriga bog'lanib bo'lmaydi?",
        options: [
            "Taqdimot ichidagi boshqa slaydga",
            "Tashqi veb-saytga",
            "Elektron pochta manziliga",
            "Yangi taqdimot yaratishga"
        ],
        correct: 3
    },
    {
        question: "74. Navigatsiya uchun mo'ljallangan maxsus shakllar qanday nomlanadi?",
        options: [
            "SmartArt",
            "Harakat tugmalari",
            "Diagrammalar",
            "Belgilar"
        ],
        correct: 1
    },
    {
        question: "75. Agar siz tomoshabinlarga san'atkorning veb-saytiga o'tish imkoniyatini bermoqchi bo'lsangiz, qanday giperhavola turidan foydalanasiz?",
        options: [
            "Slaydga havola",
            "Faylga havola",
            "Veb-sahifaga havola",
            "Elektron pochta manziliga havola"
        ],
        correct: 2
    },
    {
        question: "76. 'Uy' tugmasini yaratishda uning asosiy vazifasi nima?",
        options: [
            "Taqdimotni yopish",
            "Asosiy menyu yoki kirish slaydiga qaytish",
            "Keyingi slaydga o'tish",
            "Tasvir qo'shish"
        ],
        correct: 1
    },
    {
        question: "77. Giperhavola qo'shish uchun matn yoki ob'ektni tanlaganingizdan so'ng, qanday tezkor amal bajarish mumkin?",
        options: [
            "F5 tugmasini bosish",
            "Sichqonchaning o'ng tugmasi bilan bosib, 'Giperhavola' ni tanlash",
            "Ctrl+Z tugmalarini bosish",
            "Faqat menyu orqali"
        ],
        correct: 1
    },
    {
        question: "78. 'O'z yo'lingizni tanlang' turidagi interaktiv taqdimot nima uchun yaratiladi?",
        options: [
            "Chop etish uchun",
            "Tomoshabinlarga o'z tanlovi asosida bo'limlar o'rtasida o'tish imkoniyatini berish",
            "Matnni tez kiritish uchun",
            "Faqat bitta mavzuni ko'rsatish uchun"
        ],
        correct: 1
    },
    {
        question: "79. Giperhavolalar bilan taqdimotni qanday formatda saqlash maqsadga muvofiq?",
        options: [
            "Faqat .pdf formatida",
            "PowerPoint Show formatida",
            "Faqat .jpg formatida",
            ".txt formatida"
        ],
        correct: 1
    },
    {
        question: "80. Giperhavolalar yordamida chiziqli bo'lmagan taqdimot yaratishda nima qilish tavsiya etiladi?",
        options: [
            "Barcha slaydlarni o'chirish",
            "Faqat bir xil ranglardan foydalanish",
            "Oldindan batafsil kontur yoki oqim diagrammasini yaratish",
            "Faqat rasmlardan foydalanish"
        ],
        correct: 2
    },
    {
        question: "81. PowerPoint interfeysining qaysi qismi taqdimotdagi barcha slaydlarning tartibini ko'rsatadi?",
        options: [
            "Tasma",
            "Slaydlar paneli",
            "Slayd ish maydoni",
            "Eslatmalar paneli"
        ],
        correct: 1
    },
    {
        question: "82. Samarali taqdimotni yaratishning birinchi kaliti nima?",
        options: [
            "Ko'p animatsiya qo'llash",
            "Puxta rejalashtirish va tashkil etish",
            "Qizil fondan foydalanish",
            "Barcha slaydlarni bir xil qilish"
        ],
        correct: 1
    },
    {
        question: "83. Yaxshi tuzilgan taqdimot odatda qanday qismlardan iborat?",
        options: [
            "Faqat rasmlar",
            "Kirish, tana va xulosa",
            "Faqat boshqa veb-saytlarga havolalar",
            "Faqat matn"
        ],
        correct: 1
    },
    {
        question: "84. Slaydning fonini, ranglarini va shriftlarini o'zgartirish uchun PowerPoint-ning qaysi yorlig'i ishlatiladi?",
        options: [
            "Uy",
            "Animatsiya",
            "Dizayn",
            "Slayd-shou"
        ],
        correct: 2
    },
    {
        question: "85. San'at va madaniyat taqdimotlari uchun slaydlarni loyihalashda qanday maslahat berilgan?",
        options: [
            "Iloji boricha ko'proq matn yozing",
            "Minimal matn va yuqori sifatli tasvirlardan foydalaning",
            "Faqat qora va oq ranglardan foydalaning",
            "Har bir slaydga 10 ta rasm qo'ying"
        ],
        correct: 1
    },
    {
        question: "86. PowerPoint-ga videoni qo'shish uchun qaysi menyu bandidan foydalaniladi?",
        options: [
            "Dizayn > Fon uslublari",
            "Ko'rib chiqish > Imlo",
            "Qo'shish > Video",
            "Animatsiya > Animatsiya paneli"
        ],
        correct: 2
    },
    {
        question: "87. Bir slaydning ikkinchisiga qanday o'tishini boshqaruvchi vizual effekt qanday nomlanadi?",
        options: [
            "Animatsiya",
            "O'tish",
            "Giperhavola",
            "Harakat tugmasi"
        ],
        correct: 1
    },
    {
        question: "88. Slayd ichidagi matn yoki rasm kabi ob'ektlarning harakatini boshqarish uchun qanday vosita ishlatiladi?",
        options: [
            "Mavzu",
            "O'tish",
            "Animatsiya",
            "Eslatmalar paneli"
        ],
        correct: 2
    },
    {
        question: "89. Foydalanuvchilarga slaydlar yoki tashqi manbalar orasida harakat qilish imkoniyatini beruvchi interaktiv element qaysi?",
        options: [
            "Fon rangi",
            "Giperhavola",
            "Shrift o'lchami",
            "Slayd sarlavhasi"
        ],
        correct: 1
    },
    {
        question: "90. Taqdimotni videoga aylantirib saqlash uchun qaysi menyu yo'li ishlatiladi?",
        options: [
            "Fayl > Chop et",
            "Fayl > Boshqacha saqlash > PDF",
            "Fayl > Eksport > Video yaratish",
            "Slayd-shou > Boshidan"
        ],
        correct: 2
    },
    {
        question: "91. Canva-dan foydalanishni boshlash uchun nima qilish kerak?",
        options: [
            "Dasturni yuklab olish",
            "Veb-saytga tashrif buyurib, hisob ochish",
            "Faqat premium versiyasini sotib olish",
            "Dizayn sertifikatiga ega bo'lish"
        ],
        correct: 1
    },
    {
        question: "92. 'Talabalik - mening oltin davrim' mavzusi uchun qanday dizayn uslubi tavsiya etiladi?",
        options: [
            "Qorong'u va jiddiy ranglar",
            "Yosh, jonli va rang-barang dizayn",
            "Faqat oq va qora ranglar",
            "Juda murakkab naqshlar"
        ],
        correct: 1
    },
    {
        question: "93. Slayd-shouning birinchi slaydi qanday bo'lishi kerak?",
        options: [
            "Xulosa slayd",
            "Tana slaydi",
            "Sarlavhali slayd",
            "Reklama slayd"
        ],
        correct: 2
    },
    {
        question: "94. Canva-da matn qo'shish uchun qaysi asboblar paneli bo'limidan foydalaniladi?",
        options: [
            "Elementlar",
            "Rasmlar",
            "Matn",
            "Audio"
        ],
        correct: 2
    },
    {
        question: "95. 'Akademik tajribalar' slaydiga qanday vizual elementlar qo'shish tavsiya etiladi?",
        options: [
            "Kitoblar va qalamlar tasvirlari",
            "Dengiz manzaralari",
            "Avtomobil rasmlari",
            "Oshxona anjomlari"
        ],
        correct: 0
    },
    {
        question: "96. Slayd-shouda matnni qanday tutish kerak?",
        options: [
            "Iloji boricha ko'proq matn yozish",
            "Matnni ixcham va qisqa saqlash",
            "Faqat sarlavha yozish",
            "Matnni butunlay tashlab ketish"
        ],
        correct: 1
    },
    {
        question: "97. Canva-da slayd elementlariga harakat qo'shish uchun qanday funksiya mavjud?",
        options: [
            "Fonni o'zgartirish",
            "Animatsiya qo'shish",
            "Slaydni nusxalash",
            "Matn rangini o'zgartirish"
        ],
        correct: 1
    },
    {
        question: "98. Slayd-shouni tugatgandan so'ng, uni kompyuterga saqlash uchun nima qilish kerak?",
        options: [
            "'Present' tugmasini bosish",
            "'Yuklab olish' tugmasini bosish",
            "'Ulashish' tugmasini bosish",
            "Hech narsa qilish shart emas"
        ],
        correct: 1
    },
    {
        question: "99. Qaysi formatda slayd-shouni video fayl sifatida yuklab olish mumkin?",
        options: [
            "DOCX",
            "JPG",
            "MP4",
            "ZIP"
        ],
        correct: 2
    },
    {
        question: "100. Samarali slayd-shou yaratishning kaliti nima?",
        options: [
            "Faqat go'zal rasmlardan foydalanish",
            "Aniq bir hikoya qilish va dizaynni soddaligini saqlash",
            "Har bir slaydga 10 ta animatsiya qo'shish",
            "Faqat o'z suratlaridan foydalanish"
        ],
        correct: 1
    },
    {
        question: "101. Zamonaviy axborot texnologiyalari san'at va madaniyatga qanday ta'sir ko'rsatmoqda?",
        options: [
            "Faqat arxivlashni osonlashtiradi",
            "Ijodkorlik, tarqatish va ta'limda yangi imkoniyatlar yaratmoqda",
            "An'anaviy san'atni butunlay yo'q qilmoqda",
            "Faqat tasvir sifatini yaxshilaydi"
        ],
        correct: 1
    },
    {
        question: "102. Raqamli multimedia vositalariga misol qaysi?",
        options: [
            "Google Drive",
            "Adobe Creative Suite",
            "Facebook",
            "Wikipedia"
        ],
        correct: 1
    },
    {
        question: "103. Bulutga asoslangan platformalarning asosiy afzalligi nima?",
        options: [
            "Ofis dasturlarini o'rnatish",
            "Real vaqt rejimida masofaviy hamkorlik",
            "Internetni tezlashtirish",
            "Kompyuter xotirasini kengaytirish"
        ],
        correct: 1
    },
    {
        question: "104. Virtual reallik texnologiyasi qayerda qo'llanilishi mumkin?",
        options: [
            "Faqat o'yinlarda",
            "Virtual muzey ekskursiyalarida",
            "Matnlarni tarjima qilishda",
            "Faqat tibbiyotda"
        ],
        correct: 1
    },
    {
        question: "105. Sun'iy intellekt yordamida yaratilgan san'at qanday ataladi?",
        options: [
            "An'anaviy san'at",
            "Raqamli fotosurat",
            "Generativ san'at",
            "Portret rasmlar"
        ],
        correct: 2
    },
    {
        question: "106. Mediasavodxonlik deganda nima tushuniladi?",
        options: [
            "Faqat video yaratish",
            "Turli media kontentni tahlil qilish, baholash va yaratish qobiliyati",
            "Kompyuter dasturlarini yozish",
            "Internetda ko'p vaqt o'tkazish"
        ],
        correct: 1
    },
    {
        question: "107. Raqamli asarda mualliflik huquqini himoya qilish usuli qaysi?",
        options: [
            "Hech qanday himoya yo'q",
            "Creative Commons litsenziyalaridan foydalanish",
            "Faqat qog'ozda saqlash",
            "Internetga joylashtirmaslik"
        ],
        correct: 1
    },
    {
        question: "108. 'Adolatli foydalanish' tamoyili nimaga imkon beradi?",
        options: [
            "Barcha asarlarni bepul tarqatish",
            "Mualliflik huquqli materiallardan ta'lim maqsadlarida cheklangan foydalanish",
            "Tijorat maqsadlarida bepul foydalanish",
            "Boshqa asarlarni o'zgartirish"
        ],
        correct: 1
    },
    {
        question: "109. Axborot xavfsizligini ta'minlash usuli qaysi?",
        options: [
            "Parollarni himoya qilish va ko'p faktorli autentifikatsiya",
            "Barcha ma'lumotlarni ijtimoiy tarmoqlarga joylashtirish",
            "Antivirus dasturini o'chirib qo'yish",
            "Shifrlashdan voz kechish"
        ],
        correct: 0
    },
    {
        question: "110. Raqamli ta'lim resurslarining asosiy afzalligi nima?",
        options: [
            "Faqat o'qituvchilar uchun",
            "Moslashuvchanlik va keng kirish imkoniyati",
            "Har doim qimmat",
            "Faqat sinfda foydalanish"
        ],
        correct: 1
    },
    {
        question: "111. Onlayn kurslar va veb-seminarlar taklif qiladigan platformaga misol qaysi?",
        options: [
            "Photoshop",
            "Coursera",
            "Microsoft Word",
            "Google Translate"
        ],
        correct: 1
    },
    {
        question: "112. Raqamli ta'lim resurslarini tanlashda qaysi mezon muhim emas?",
        options: [
            "Muhimligi",
            "Sifat",
            "Narxi eng qimmati",
            "Interaktivlik"
        ],
        correct: 2
    },
    {
        question: "113. Elektron kutubxonalarning asosiy afzalligi nima?",
        options: [
            "Faqat chop etilgan kitoblar",
            "Dunyoning istalgan nuqtasidan ilmiy materiallarga kirish",
            "Faqat badiiy adabiyot",
            "Oflayn ishlash"
        ],
        correct: 1
    },
    {
        question: "114. Elektron kutubxonalarda qidiruv samaradorligini oshirish usuli qaysi?",
        options: [
            "Tasodifiy so'zlar yozish",
            "Kalit so'zlar va mantiqiy operatorlardan foydalanish",
            "Faqat bir marta qidirish",
            "Barcha natijalarni ochmasdan saqlash"
        ],
        correct: 1
    },
    {
        question: "115. Ochiq onlayn kurslar taklif qiladigan platformaga misol qaysi?",
        options: [
            "YouTube",
            "FutureLearn",
            "Telegram",
            "Photoshop"
        ],
        correct: 1
    },
    {
        question: "116. Ommaviy onlayn kursni tanlashda nima hisobga olinishi kerak?",
        options: [
            "Faqat kurs narxi",
            "Kurs mazmuni va o'qituvchi tajribasi",
            "Platformaning rangi",
            "Faqat kurs davomiyligi"
        ],
        correct: 1
    },
    {
        question: "117. Kengaytirilgan reallik texnologiyasi qanday ishlaydi?",
        options: [
            "Faqat virtual dunyo yaratadi",
            "Raqamli elementlarni real dunyoga qo'shadi",
            "Kompyuterni ishlatmaydi",
            "Faqat audio effektlar beradi"
        ],
        correct: 1
    },
    {
        question: "118. Raqamli asrda san'atkorlar uchun qanday muammo kuchaygan?",
        options: [
            "Ranglar yetishmasligi",
            "Mualliflik huquqining buzilishi",
            "Qog'oz tanqisligi",
            "Fotosurat apparatlari qimmatlashishi"
        ],
        correct: 1
    },
    {
        question: "119. Raqamli ta'lim resurslarining qaysi turi talabalar uchun qulaylik yaratadi?",
        options: [
            "Faqat bosma darsliklar",
            "Asenxron o'rganish imkoniyati",
            "Faqat sinfda dars o'tish",
            "O'qituvchi bilan doimiy aloqa"
        ],
        correct: 1
    },
    {
        question: "120. Zamonaviy axborot texnologiyalaridan foydalanishda qanday me'yorga rioya qilish kerak?",
        options: [
            "Faqat texnik qobiliyat",
            "Axloqiy me'yorlar va huquqiy qoidalar",
            "Faqat moda trendlari",
            "Faqat qulaylik"
        ],
        correct: 1
    },
    {
        question: "121. Multimedia va infografikaning uyg'unligi nima uchun muhim?",
        options: [
            "Matnlarni qisqartirish uchun",
            "Murakkab ma'lumotlarni vizual va jozibali qilish",
            "Faqat ranglarni ko'paytirish uchun",
            "Barcha slaydlarni bir xil qilish uchun"
        ],
        correct: 1
    },
    {
        question: "122. Canva platformasining asosiy afzalligi nimada?",
        options: [
            "Faqat pullik shablonlar taklif etadi",
            "Intuitiv interfeys va keng shablon kutubxonasi",
            "Faqat mobil ilovada ishlaydi",
            "Video tahrirlash imkoniyati yo'q"
        ],
        correct: 1
    },
    {
        question: "123. Google Workspace tarkibiga nima kiradi?",
        options: [
            "Google Docs, Sheets, Slides",
            "Photoshop, Illustrator",
            "Telegram, WhatsApp",
            "YouTube, Netflix"
        ],
        correct: 0
    },
    {
        question: "124. Prezi'ni boshqa taqdimot vositalaridan farqlovchi xususiyat qaysi?",
        options: [
            "Faqat matn yozish mumkin",
            "An'anaviy slaydlar yaratish",
            "Chiziqli bo'lmagan, kattalashtiriladigan tuval",
            "Faqat oflayn ishlaydi"
        ],
        correct: 2
    },
    {
        question: "125. AutoPlay Media Studio dasturi nima uchun mo'ljallangan?",
        options: [
            "Faqat matematik hisob-kitoblar uchun",
            "CD/DVD asosida interaktiv taqdimotlar yaratish",
            "Matnlarni tarjima qilish uchun",
            "Ovoz yozish uchun"
        ],
        correct: 1
    },
    {
        question: "126. PowerPoint'da interaktivlikni oshirish uchun qanday vositalardan foydalanish mumkin?",
        options: [
            "Faqat rang tanlash",
            "Animatsiyalar va giperhavolalar",
            "Faqat fon rasmlari",
            "Matn o'lchamini o'zgartirish"
        ],
        correct: 1
    },
    {
        question: "127. Infografikaning asosiy maqsadi nima?",
        options: [
            "Matnni ko'paytirish",
            "Murakkab ma'lumotlarni vizual va tushunarli qilish",
            "Faqat raqamlar yozish",
            "Slaydlar sonini ko'paytirish"
        ],
        correct: 1
    },
    {
        question: "128. Qaysi dastur buklet va varaqalar loyihalash uchun mos?",
        options: [
            "Microsoft Publisher",
            "Microsoft Excel",
            "Google Translate",
            "Windows Media Player"
        ],
        correct: 0
    },
    {
        question: "129. Animatsiyalarni haddan tashqari ko'p ishlatish qanday ta'sir ko'rsatadi?",
        options: [
            "Taqdimotni yanada jozibali qiladi",
            "Tomoshabinlarni chalg'itishi mumkin",
            "Tezroq tugashiga yordam beradi",
            "Hech qanday ta'siri yo'q"
        ],
        correct: 1
    },
    {
        question: "130. Giperhavola nima?",
        options: [
            "Matnning shrift turi",
            "Boshqa slayd, fayl yoki veb-sahifaga bog'lanish",
            "Rasmning o'lchami",
            "Videoning davomiyligi"
        ],
        correct: 1
    },
    {
        question: "131. Vizit kartasiga QR kod qo'shish nima uchun foydali?",
        options: [
            "Uni og'irlashtiradi",
            "Raqamli manbaga tezkor kirish imkoniyati",
            "Faqat bezak uchun",
            "Narxini oshiradi"
        ],
        correct: 1
    },
    {
        question: "132. 'Minimal matn' printsipi nimani anglatadi?",
        options: [
            "Iloji boricha ko'p matn yozish",
            "Slaydlarni matn bilan ortiqcha to'ldirmaslik",
            "Matnni butunlay olib tashlash",
            "Faqat sarlavha yozish"
        ],
        correct: 1
    },
    {
        question: "133. Multimedia elementlarini tanlashda nima muhim?",
        options: [
            "Faqat ularning hajmi",
            "Sifat va mavzuga muvofiqlik",
            "Faqat ranglari",
            "Faqat nomi"
        ],
        correct: 1
    },
    {
        question: "134. Bulutli xizmatlarning asosiy afzalligi qaysi?",
        options: [
            "Faqat kompyuterda ishlash",
            "Internet bilan istalgan joydan kirish va hamkorlik",
            "Doim oflayn rejim",
            "Barcha funksiyalar pullik"
        ],
        correct: 1
    },
    {
        question: "135. PowerPoint'da 'Trigger' nima?",
        options: [
            "Yangi slayd qo'shish tugmasi",
            "Ma'lum harakat bilan ishga tushadigan animatsiya",
            "Matnning turi",
            "Fon rangi"
        ],
        correct: 1
    },
    {
        question: "136. Interaktiv taqdimotning afzalligi nima?",
        options: [
            "Tomoshabinlarni passiv qiladi",
            "Auditoriyani faol ishtirokini ta'minlaydi",
            "Taqdimotchi uchun qiyinroq",
            "Vaqtni cho'zadi"
        ],
        correct: 1
    },
    {
        question: "137. Canva'da loyiha ustida bir necha kishi ishlay oladimi?",
        options: [
            "Yo'q, faqat bir kishi",
            "Ha, real vaqt rejimida hamkorlik qilish mumkin",
            "Faqat tugatgandan keyin baham ko'rish mumkin",
            "Faqat mobil ilovada"
        ],
        correct: 1
    },
    {
        question: "138. Prezi'da taqdimotni masofadan boshqarish mumkinmi?",
        options: [
            "Yo'q, ilova yo'q",
            "Ha, mobil ilova orqali",
            "Faqat kompyuterdan",
            "Hech qachon"
        ],
        correct: 1
    },
    {
        question: "139. Animatsiya effektlarini qo'shishda nima muhim?",
        options: [
            "Barcha elementlarga har xil effekt berish",
            "Maqsadli va o'lchovli foydalanish",
            "Faqat bitta turdagi animatsiya ishlatish",
            "Animatsiyalarni juda tez qilish"
        ],
        correct: 1
    },
    {
        question: "140. Giperhavolalarni qo'shishdan oldin nima qilish kerak?",
        options: [
            "Faqat joylashtirish kifoya",
            "Barcha havolalarni ishlashini tekshirish",
            "Ularni faqat oxiriga qo'shish",
            "Hech narsa"
        ],
        correct: 1
    },
    {
        question: "141. Taqdimotni video formatida eksport qilish nima uchun foydali?",
        options: [
            "Faqat saqlash uchun",
            "Oflayn ko'rish yoki onlayn tarqatish uchun",
            "Matnni o'zgartirish uchun",
            "Hajmini kichraytirish uchun"
        ],
        correct: 1
    },
    {
        question: "142. Infografika yaratishda qaysi element muhim emas?",
        options: [
            "Vizual ierarxiya",
            "Aniqlik",
            "Keraksiz tafsilotlar",
            "Belgilar va piktogrammalar"
        ],
        correct: 2
    },
    {
        question: "143. Google Slides'ning PowerPoint'dan asosiy farqi nimada?",
        options: [
            "Hech qanday farqi yo'q",
            "Bulutda ishlash va real vaqtda hamkorlik",
            "Animatsiyalar yo'q",
            "Faqat Windows'da ishlaydi"
        ],
        correct: 1
    },
    {
        question: "144. Multimedia taqdimotda audio qo'shish nima uchun kerak?",
        options: [
            "Faqat fonni to'ldirish uchun",
            "Kayfiyat yaratish va e'tiborni yo'naltirish",
            "Hajmini oshirish uchun",
            "Barcha javoblar to'g'ri"
        ],
        correct: 1
    },
    {
        question: "145. 'Drag-and-drop' interfeysi nimani anglatadi?",
        options: [
            "Elementlarni sichqoncha yordamida sudrab joylashtirish",
            "Klaviatura bilan matn kiritish",
            "Ovozli buyruqlar berish",
            "Dasturni yuklab olish"
        ],
        correct: 0
    },
    {
        question: "146. PowerPoint'da slayd o'tish effektlari qayerdan sozlanadi?",
        options: [
            "'Dizayn' yorlig'i",
            "'O'tishlar' yorlig'i",
            "'Ko'rish' yorlag'i",
            "'Fayl' menyusi"
        ],
        correct: 1
    },
    {
        question: "147. Canva'da dizaynni yuklab olish mumkin bo'lgan formatlar qaysi?",
        options: [
            "Faqat JPG",
            "PDF, MP4, PPTX",
            "Faqat PNG",
            "Hech qanday formatda emas"
        ],
        correct: 1
    },
    {
        question: "148. Interaktiv taqdimotning tarkib jadvali nima uchun kerak?",
        options: [
            "Slaydlar sonini ko'rsatish uchun",
            "Tez navigatsiya va mavzularga o'tish imkoniyati",
            "Faqat bezak uchun",
            "Taqdimotni uzaytirish uchun"
        ],
        correct: 1
    },
    {
        question: "149. Animatsiyani bosqichma-bosqich ko'rsatish nima uchun qo'llaniladi?",
        options: [
            "Tomoshabinlarni chalg'itish uchun",
            "Ma'lumotni sekinlikcha ochib berish va tushunishni osonlashtirish",
            "Taqdimot vaqtini kamaytirish uchun",
            "Barcha ma'lumotni bir vaqtda ko'rsatish"
        ],
        correct: 1
    },
    {
        question: "150. Giperhavola qaysi elementga bog'lanishi mumkin?",
        options: [
            "Faqat matnga",
            "Matn, rasm, shakl",
            "Faqat videoga",
            "Hech narsaga"
        ],
        correct: 1
    },
    {
        question: "151. Bulutli xizmatlarning 'hamkorlik' imkoniyati nimani anglatadi?",
        options: [
            "Faqat faylni ko'rish",
            "Bir necha kishi bir loyiha ustida real vaqtda ishlashi",
            "Shaxsiy fayllarni o'chirish",
            "Faqat chat qilish"
        ],
        correct: 1
    },
    {
        question: "152. PowerPoint'da 'SmartArt' nima uchun ishlatiladi?",
        options: [
            "Matnni chiroyli yozish uchun",
            "Diagramma va vizual tuzilmalar yaratish",
            "Videoni qirqish uchun",
            "Ovoz qo'shish uchun"
        ],
        correct: 1
    },
    {
        question: "153. Canva'da yangi loyiha qanday boshlanadi?",
        options: [
            "'Dizayn yaratish' tugmasi orqali",
            "Kompyuterni qayta ishga tushirish orqali",
            "Faqat shablonlarsiz",
            "'Yuklab olish' tugmasi orqali"
        ],
        correct: 0
    },
    {
        question: "154. Prezi'da 'Path Points' nima?",
        options: [
            "Taqdimotning boshlang'ich nuqtasi",
            "Tuvalning muayyan joylariga o'tish uchun belgilar",
            "Matn kiritish joylari",
            "Videoning davomiyligi"
        ],
        correct: 1
    },
    {
        question: "155. Infografikada vizual ierarxiya nima uchun kerak?",
        options: [
            "Barcha elementlarni bir xil ko'rsatish uchun",
            "Tomoshabin ko'zini muhim ma'lumotga yo'naltirish",
            "Faqat ranglar tartibi",
            "Hech qanday ahamiyati yo'q"
        ],
        correct: 1
    },
    {
        question: "156. Animatsiya effektlarining asosiy turlari qaysilar?",
        options: [
            "Kirish, Urg'u, Chiqish",
            "Faqat aylanish",
            "Rang o'zgartirish",
            "Ovoz balandligi"
        ],
        correct: 0
    },
    {
        question: "157. Interaktiv taqdimotni yaratishda birinchi qadam nima?",
        options: [
            "Darhol animatsiya qo'shish",
            "Maqsadni va auditoriyani aniqlash",
            "Barcha rasmlarni joylashtirish",
            "Eng chiroyli shriftni tanlash"
        ],
        correct: 1
    },
    {
        question: "158. Giperhavolani 'qaytish' tugmasi sifatida ishlatish nima uchun muhim?",
        options: [
            "Tomoshabinni asosiy menyuga qaytarish",
            "Taqdimotni uzaytirish",
            "Faqat tugmalar sonini ko'paytirish",
            "Hech qanday ahamiyati yo'q"
        ],
        correct: 0
    },
    {
        question: "159. Multimedia elementlarini tanlashda eng yaxshi amaliyot qaysi?",
        options: [
            "Iloji boricha ko'p video qo'shish",
            "Maqsadga mos va sifatli kontent tanlash",
            "Faqat bepul materiallardan foydalanish",
            "Barcha elementlarni bir xil qilish"
        ],
        correct: 1
    },
    {
        question: "160. Zamonaviy taqdimot vositalaridan foydalanishning asosiy maqsadi nima?",
        options: [
            "Faqat vaqtni tejash",
            "Xabarni samarali, jozibali va esda qolarli tarzda etkazish",
            "Barcha animatsiyalarni ko'rsatish",
            "Faqat o'zini ko'rsatish"
        ],
        correct: 1
    },
    {
        question: "161. Canva dasturi nima?",
        options: [
            "Video tahrirlash dasturi",
            "Veb-ga asoslangan dizayn vositasi",
            "Matn muharriri",
            "Kalkulyator dasturi"
        ],
        correct: 1
    },
    {
        question: "162. Canva'dan foydalanish uchun nima kerak?",
        options: [
            "Faqat pullik obuna",
            "Internet va brauzer",
            "Kuchli kompyuter dasturi",
            "Faqat rasm yuklash"
        ],
        correct: 1
    },
    {
        question: "163. Canva interfeysida asosiy ish maydoni qaysi?",
        options: [
            "Qidiruv paneli",
            "Chap asboblar paneli",
            "Tuval",
            "Yuqori asboblar paneli"
        ],
        correct: 2
    },
    {
        question: "164. Flyer nima uchun ishlatiladi?",
        options: [
            "Uzoq hikoyalar yozish uchun",
            "Tadbirlarni targ'ib qilish va tez ma'lumot uzatish",
            "Faqat raqamlar kiritish uchun",
            "Video tomosha qilish uchun"
        ],
        correct: 1
    },
    {
        question: "165. Canva'da flayer yaratishni qanday boshlash mumkin?",
        options: [
            "'Flyer' deb qidirib, shablon tanlash",
            "Dasturni qayta ishga tushirish",
            "Faqat o'z rasmini yuklash",
            "Barcha elementlarni o'chirish"
        ],
        correct: 0
    },
    {
        question: "166. Flayer dizaynini moslashtirishda nima o'zgartirilmaydi?",
        options: [
            "Matn",
            "Rasmlar",
            "Canva'ning URL manzili",
            "Ranglar"
        ],
        correct: 2
    },
    {
        question: "167. Buklet va flayer o'rtasidagi asosiy farq nima?",
        options: [
            "Ranglar soni",
            "Buklet ko'p sahifali, flayer bir sahifali",
            "Faqat shriftlari",
            "Yuklab olish formati"
        ],
        correct: 1
    },
    {
        question: "168. Canva'da bukletga qo'shimcha sahifa qanday qo'shiladi?",
        options: [
            "'Sahifani qo'shish' tugmasi orqali",
            "Faqat shablondan nusxa ko'chirish",
            "Matn yozish orqali",
            "Avtomatik ravishda"
        ],
        correct: 0
    },
    {
        question: "169. Dizayn elementlari qayerdan topiladi?",
        options: [
            "'Fayl' menyusidan",
            "'Elementlar' yorlig'idan",
            "Faqat internetdan yuklab olish",
            "'Chop etish' oynasidan"
        ],
        correct: 1
    },
    {
        question: "170. Canva'da matnga effekt qanday qo'shiladi?",
        options: [
            "Matnni bosib, 'Effektlar' tugmasini tanlash",
            "Faqat rangni o'zgartirish",
            "Rasm qo'shish orqali",
            "Hech qanday yo'l bilan"
        ],
        correct: 0
    },
    {
        question: "171. Dizaynni chop etish uchun qaysi formatda yuklab olish tavsiya etiladi?",
        options: [
            "MP3",
            "PDF Print",
            "DOCX",
            "TXT"
        ],
        correct: 1
    },
    {
        question: "172. Dizaynni ijtimoiy tarmoqlarga joylash uchun qaysi format yaxshi?",
        options: [
            "PDF",
            "PNG yoki JPEG",
            "EXE",
            "ZIP"
        ],
        correct: 1
    },
    {
        question: "173. Canva'da rang sxemasini o'zgartirish uchun qaysi vosita ishlatiladi?",
        options: [
            "'Matn' yorlig'i",
            "Yuqori panelda 'Rang' vositası",
            "'Yuklashlar' bo'limi",
            "'Elementlar' menyusi"
        ],
        correct: 1
    },
    {
        question: "174. Flyer yaratishda 'grid lines' nima uchun kerak?",
        options: [
            "Rasmni kesish uchun",
            "Elementlarni tekislash va tartibga solishda yordam beradi",
            "Matnni qora qilish uchun",
            "Internet tezligini o'lchash uchun"
        ],
        correct: 1
    },
    {
        question: "175. Canva'da o'z rasmlaringizni qanday yuklaysiz?",
        options: [
            "'Elementlar' orqali",
            "'Yuklashlar' yorlig'i orqali",
            "Matn maydoniga sudrab",
            "'Chop etish' oynasidan"
        ],
        correct: 1
    },
    {
        question: "176. Buklet muqova sahifasi qanday bo'lishi kerak?",
        options: [
            "Faqat rangli",
            "Diqqatni jalb qiluvchi va mazmunni aks ettiruvchi",
            "Faqat matndan iborat",
            "Juda oddiy"
        ],
        correct: 1
    },
    {
        question: "177. Canva'da dizaynni saqlash qanday amalga oshiriladi?",
        options: [
            "Avtomatik saqlanadi",
            "Har doim qo'lda saqlash kerak",
            "Faqat yuklab olgandan keyin",
            "Hech qachon saqlanmaydi"
        ],
        correct: 0
    },
    {
        question: "178. 'Call to Action' bukletda qayerda bo'lishi mumkin?",
        options: [
            "Faqat bosh sahifada",
            "Oxirgi sahifada",
            "Hech qayerda",
            "Har bir sahifada"
        ],
        correct: 1
    },
    {
        question: "179. Canva'da shrift uslubini o'zgartirish mumkinmi?",
        options: [
            "Yo'q, faqat bitta shrift",
            "Ha, keng tanlovdagi shriftlar mavjud",
            "Faqat pullik versiyada",
            "Faqat inglizcha shriftlar"
        ],
        correct: 1
    },
    {
        question: "180. Dizaynni tugatgandan so'ng nima qilish kerak?",
        options: [
            "Darhol chop etish",
            "Yuklab olish yoki baham ko'rish",
            "Boshqa dasturga ko'chirish",
            "Hech narsa"
        ],
        correct: 1
    },
    {
        question: "181. Canva'da elementlarning o'lchamini qanday o'zgartirish mumkin?",
        options: [
            "Faqat dastur kodini o'zgartirish",
            "Elementni bosib, burchaklaridan tortib",
            "Matn yozish orqali",
            "Ilova yuklab olish orqali"
        ],
        correct: 1
    },
    {
        question: "182. Flyer yaratishda eng muhim ma'lumotlar qaysilar?",
        options: [
            "Faqat rasm",
            "Tadbir nomi, sana, joy, asosiy xabar",
            "Ishlatilgan shriftlar ro'yxati",
            "Dizaynchi ismi"
        ],
        correct: 1
    },
    {
        question: "183. Canva'da fon teksturasi qanday qo'shiladi?",
        options: [
            "'Matn' yorlig'idan",
            "'Elementlar'dan qidirib, tuvalga sudrab",
            "'Chop etish' parametrida",
            "Faqat fon rangi sifatida"
        ],
        correct: 1
    },
    {
        question: "184. Dizaynni raqamli tarqatishda nimaga e'tibor berish kerak?",
        options: [
            "Faqat ranglar yorqinligiga",
            "Fayl hajmi va sifatiga",
            "Matnning uzunligiga",
            "Sahifalar soniga"
        ],
        correct: 1
    },
    {
        question: "185. Canva'da bir loyihada bir nechta sahifa bilan ishlash mumkinmi?",
        options: [
            "Yo'q, faqat bir sahifa",
            "Ha, buklet yaratishda",
            "Faqat pullik obunada",
            "Faqat kompyuterga yuklab olgandan keyin"
        ],
        correct: 1
    },
    {
        question: "186. Canva Pro nima uchun kerak?",
        options: [
            "Dasturdan foydalanish uchun",
            "Qo'shimcha funksiyalar va resurslar uchun",
            "Faqat yuklab olish uchun",
            "Hech qachon kerak emas"
        ],
        correct: 1
    },
    {
        question: "187. Dizayn elementlarini tekislashda nima yordam beradi?",
        options: [
            "Tasodifiy joylashtirish",
            "Canva'ning avtomatik tekislash yo'riqnomalari",
            "Faqat ko'z bilan",
            "Boshqa dastur yordamida"
        ],
        correct: 1
    },
    {
        question: "188. Flyer yaratishda 'mavzu' filtri nima uchun qo'llaniladi?",
        options: [
            "Internet tezligini oshirish uchun",
            "Tegishli shablonlarni tez topish uchun",
            "Matnni tartibga solish uchun",
            "Rasm sifatini yaxshilash uchun"
        ],
        correct: 1
    },
    {
        question: "189. Canva'da loyiha nomini o'zgartirish mumkinmi?",
        options: [
            "Yo'q, avtomatik nomlanadi",
            "Ha, yuqori panelda nom maydonidan",
            "Faqat yangi hisob ochish orqali",
            "Hech qachon"
        ],
        correct: 1
    },
    {
        question: "190. Dizaynni yaratishda nafaqat ko'rinishi, balki nima muhim?",
        options: [
            "Faqat ranglar soni",
            "Xabarning aniq va tushunarli etkazilishi",
            "Dizaynning murakkabligi",
            "Barcha bo'sh joylarni to'ldirish"
        ],
        correct: 1
    },
    {
        question: "191. Canva'da dizaynni bekor qilish tugmasi qaysi?",
        options: [
            "Ctrl+Z",
            "Ctrl+C",
            "Ctrl+V",
            "Ctrl+X"
        ],
        correct: 0
    },
    {
        question: "192. Buklet yaratishda har bir sahifaning mazmuni qanday bo'lishi kerak?",
        options: [
            "Bir xil",
            "Mavzuga mos va mantiqiy ketma-ketlikda",
            "Tasodifiy",
            "Faqat rasmlardan iborat"
        ],
        correct: 1
    },
    {
        question: "193. Canva'da matn qutisini qanday yaratish mumkin?",
        options: [
            "'Matn' yorlig'idan matn uslubini tanlash",
            "Rasm yuklash orqali",
            "'Elementlar' dan piktogramma tanlash",
            "Avtomatik yaratiladi"
        ],
        correct: 0
    },
    {
        question: "194. Dizaynni chop etishdan oldin nima qilish tavsiya etiladi?",
        options: [
            "Darhol chop etish",
            "Ko'rib chiqish va xatolarni tekshirish",
            "Boshqa formatga o'tkazish",
            "Hech narsa"
        ],
        correct: 1
    },
    {
        question: "195. Canva'da dizaynni boshqa foydalanuvchi bilan baham ko'rish mumkinmi?",
        options: [
            "Yo'q, imkoni yo'q",
            "Ha, ulashish tugmasi orqali",
            "Faqat chop etib berish",
            "Faqat Canva Pro'da"
        ],
        correct: 1
    },
    {
        question: "196. Flyer dizaynida 'oq joy' nima uchun kerak?",
        options: [
            "Dizaynni ortiqcha yuklamaslik va diqqatni markazlash uchun",
            "Vaqtni tejash uchun",
            "Kamroq rang ishlatish uchun",
            "Barcha javoblar noto'g'ri"
        ],
        correct: 0
    },
    {
        question: "197. Canva'da loyiha qanday saqlanadi?",
        options: [
            "Faqat kompyuterga yuklab olganda",
            "Avtomatik ravishda bulutda",
            "Faqat USB fleshkaga",
            "Hech qanday usulda"
        ],
        correct: 1
    },
    {
        question: "198. Dizaynni yaratishda birinchi qadam nima?",
        options: [
            "Barcha rasmlarni yuklash",
            "Maqsad va auditoriyani aniqlash",
            "Eng chiroyli shriftni tanlash",
            "Tasodifiy shablon tanlash"
        ],
        correct: 1
    },
    {
        question: "199. Canva'da shablonni tanlagandan keyin uning barcha elementlari o'zgartiriladimi?",
        options: [
            "Yo'q, faqat rasmlar",
            "Ha, har bir elementni o'zgartirish mumkin",
            "Faqat matn",
            "Hech qanday element o'zgartirilmaydi"
        ],
        correct: 1
    },
    {
        question: "200. Flyer yoki buklet yaratishning asosiy maqsadi nima?",
        options: [
            "Faqat o'zini ko'rsatish",
            "Ma'lumotni jozibali va samarali etkazish",
            "Dastur bilan tanishish",
            "Ranglar bilan tajriba o'tkazish"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let userAnswers = [];
let startTime;
let timerInterval;
let isAnswerChecked = false;
let currentCorrectIndex = 0;

// Testni boshlash
function startTest() {
    currentQuestion = 0;
    userAnswers = [];
    isAnswerChecked = false;
    startTime = new Date();

    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    document.querySelector('.btn-next').disabled = true;
    document.querySelector('.btn-finish').disabled = true;
    document.querySelector('.btn-next').style.display = 'flex';

    document.getElementById('results').classList.remove('show');
    document.getElementById('feedback').classList.remove('show');

    showQuestion();
}

// Vaqtni yangilash
function updateTimer() {
    const now = new Date();
    const diff = Math.floor((now - startTime) / 1000);
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;
    document.getElementById('timer').textContent = `⏱️ ${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Savolni ko'rsatish
function showQuestion() {
    if (currentQuestion >= testData.length) {
        finishTest();
        return;
    }

    const questionData = testData[currentQuestion];

    // Variantlarni aralashtirish
    const shuffledOptions = [...questionData.options];
    const correctAnswer = shuffledOptions[questionData.correct];

    // Variantlarni aralashtirish
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }

    // Yangi to'g'ri javob indeksini topish
    currentCorrectIndex = shuffledOptions.indexOf(correctAnswer);

    const questionHTML = `
                <div class="question-container">
                    <div class="question-number">Savol ${currentQuestion + 1}/${testData.length}</div>
                    <div class="question-text">${questionData.question}</div>
                    <div class="options-container">
                        ${shuffledOptions.map((option, index) => `
                            <div class="option" onclick="selectOption(${index})">
                                <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                                <div class="option-text">${option}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

    document.getElementById('question-area').innerHTML = questionHTML;

    const progress = ((currentQuestion) / testData.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;

    isAnswerChecked = false;
    document.querySelector('.btn-next').disabled = true;
}

// Variantni tanlash
function selectOption(selectedIndex) {
    if (isAnswerChecked) return;

    const options = document.querySelectorAll('.option');
    const selectedOption = options[selectedIndex];
    const correctOption = options[currentCorrectIndex];

    // Barcha variantlardan oldingi klasslarni olib tashlash
    options.forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });

    // Tanlangan variantni belgilash
    selectedOption.classList.add('selected');

    // Javobni tekshirish
    const isCorrect = selectedIndex === currentCorrectIndex;

    // Natijani ko'rsatish
    if (isCorrect) {
        selectedOption.classList.add('correct');
        showFeedback('✅ Toʻgʻri javob!', 'correct');
    } else {
        selectedOption.classList.add('incorrect');
        correctOption.classList.add('correct');
        showFeedback(`❌ Notoʻgʻri! Toʻgʻri javob: ${String.fromCharCode(65 + currentCorrectIndex)}`, 'incorrect');
    }

    // Javobni saqlash
    userAnswers[currentQuestion] = {
        selected: selectedIndex,
        correct: currentCorrectIndex,
        isCorrect: isCorrect
    };

    isAnswerChecked = true;
    document.querySelector('.btn-next').disabled = false;

    // Agar oxirgi savol bo'lsa
    if (currentQuestion === testData.length - 1) {
        document.querySelector('.btn-next').style.display = 'none';
        document.querySelector('.btn-finish').disabled = false;
    }
}

// Feedback ko'rsatish
function showFeedback(message, type) {
    const feedback = document.getElementById('feedback');
    feedback.textContent = message;
    feedback.className = `feedback ${type} show`;
}

// Keyingi savol
function nextQuestion() {
    if (currentQuestion < testData.length - 1) {
        currentQuestion++;
        showQuestion();
        document.getElementById('feedback').classList.remove('show');
    } else {
        finishTest();
    }
}

// Testni yakunlash
function finishTest() {
    clearInterval(timerInterval);

    let correctCount = 0;
    let resultsHTML = '';

    // Har bir savolni tekshirish
    testData.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const hasAnswer = userAnswer !== undefined;
        const isCorrect = hasAnswer ? userAnswer.isCorrect : false;

        if (isCorrect) correctCount++;

        resultsHTML += `
                    <div class="result-item ${isCorrect ? 'result-correct' : 'result-incorrect'}" style="margin: 10px 0; padding: 10px; border-radius: 8px;">
                        <strong>${index + 1}. ${question.question}</strong><br>
                        ${hasAnswer ?
                `Sizning javob: ${String.fromCharCode(65 + userAnswer.selected)} | 
                             To'g'ri javob: ${String.fromCharCode(65 + userAnswer.correct)}` :
                '❌ Javob berilmagan'
            }
                    </div>
                `;
    });

    // Umumiy natija
    const percentage = (correctCount / testData.length) * 100;
    const grade = getGrade(percentage);

    document.getElementById('final-score').textContent = `${correctCount}/${testData.length}`;
    document.getElementById('final-grade').textContent = `${grade} (${percentage.toFixed(1)}%)`;
    document.getElementById('detailed-results').innerHTML = resultsHTML;
    document.getElementById('results').classList.add('show');

    // Tugmalarni o'chirish
    document.querySelector('.btn-next').disabled = true;
    document.querySelector('.btn-finish').disabled = true;

    // Progress bar to'liq
    document.getElementById('progress').style.width = '100%';
}

// Baholash
function getGrade(percentage) {
    if (percentage >= 90) return '🏆 A\'lo';
    if (percentage >= 80) return '👍 Yaxshi';
    if (percentage >= 70) return '👌 Qoniqarli';
    if (percentage >= 60) return '⚠️ Qoniqarsiz';
    return '❌ Yomon';
}

// Dastlabki test ma'lumotlarini ko'rsatish
document.getElementById('question-area').innerHTML = `
            <div class="question-container" style="text-align: center;">
                <div class="question-text">
                    <h3>101 ta Test Tayyor!</h3>
                    <p>Jami: ${testData.length} ta savol</p>
                    <p>Har bir savol 4 ta variantli</p>
                    <p>Variantni belgilaganingizda darhol natijani ko'rasiz</p>
                </div>
                <button class="btn btn-start" onclick="startTest()" style="margin: 20px auto;">
                    🚀 Testni Boshlash
                </button>
            </div>
        `;