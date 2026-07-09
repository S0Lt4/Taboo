const tabooWords = [
  // --- AZƏRBAYCAN (Mədəniyyət, Yerlər, Adətlər) ---
  {
    target: "Qız Qalası",
    taboo: ["Bakı", "Abidə", "Sahil", "Köhnə Şəhər", "Dəniz"],
    category: "azerbaijan"
  },
  {
    target: "Kabab",
    taboo: ["Ət", "Manqal", "Şiş", "Köz", "Tüstü"],
    category: "azerbaijan"
  },
  {
    target: "Plov",
    taboo: ["Düyü", "Qazmaq", "Zəfəran", "Kişmiş", "Süfrə"],
    category: "azerbaijan"
  },
  {
    target: "Xəzər Dənizi",
    taboo: ["Su", "Bakı", "Dalğa", "Çimərlik", "Neft"],
    category: "azerbaijan"
  },
  {
    target: "Samovar",
    taboo: ["Çay", "Qaynatmaq", "Odun", "Limon", "İsti"],
    category: "azerbaijan"
  },
  {
    target: "Şuşa",
    taboo: ["Qarabağ", "Qala", "Cıdır düzü", "Köhnə", "Musiqi"],
    category: "azerbaijan"
  },
  {
    target: "Tar",
    taboo: ["Musiqi", "Alət", "Sim", "Kamança", "Milli"],
    category: "azerbaijan"
  },
  {
    target: "Nar",
    taboo: ["Meyvə", "Qırmızı", "Göyçay", "Dənə", "Şirə"],
    category: "azerbaijan"
  },
  {
    target: "Qutab",
    taboo: ["Xəmir", "Göyərti", "Ət", "Sac", "Sumaq"],
    category: "azerbaijan"
  },
  {
    target: "Armudu Stəkan",
    taboo: ["Çay", "Şüşə", "Forma", "Bel", "İçmək"],
    category: "azerbaijan"
  },
  {
    target: "Külək",
    taboo: ["Bakı", "Hava", "Əsmək", "Güclü", "Yarpaq"],
    category: "azerbaijan"
  },
  {
    target: "Novruz",
    taboo: ["Bayram", "Kosa", "Səməni", "Şəkərbura", "Tonqal"],
    category: "azerbaijan"
  },
  {
    target: "Səməni",
    taboo: ["Novruz", "Yaşıl", "Buğda", "Boşqab", "Kosa"],
    category: "azerbaijan"
  },
  {
    target: "Şəkərbura",
    taboo: ["Paxlava", "Şirniyyat", "Novruz", "Naxış", "Badam"],
    category: "azerbaijan"
  },
  {
    target: "Qarabağ Atı",
    taboo: ["Heyvan", "Cıdır", "Milli", "Qaçmaq", "Cins"],
    category: "azerbaijan"
  },
  {
    target: "Meyxana",
    taboo: ["Qafiyə", "Musiqi", "Söz", "Deyişmə", "Bakı"],
    category: "azerbaijan"
  },
  {
    target: "Kəlağayı",
    taboo: ["İpək", "Baş", "Örtük", "Qadın", "Milli"],
    category: "azerbaijan"
  },
  {
    target: "Qobustan",
    taboo: ["Qaya", "Rəsm", "Tarix", "İnsan", "Muzey"],
    category: "azerbaijan"
  },
  {
    target: "Badamdar",
    taboo: ["Bakı", "Yol", "Qəsəbə", "Yoxuş", "Ev"],
    category: "azerbaijan"
  },
  {
    target: "Palçıq Vulkanı",
    taboo: ["Təbiət", "Qobustan", "Püskürmək", "Yer", "Maye"],
    category: "azerbaijan"
  },

  // --- GÜNDƏLİK HƏYAT (Əşyalar, Fəaliyyətlər, İnsanlar) ---
  {
    target: "Telefon",
    taboo: ["Zəng", "Mobil", "Ekran", "Şəkil", "İnternet"],
    category: "daily"
  },
  {
    target: "Saat",
    taboo: ["Vaxt", "Dəqiqə", "Saniyə", "Əqrəb", "Zəng"],
    category: "daily"
  },
  {
    target: "Güzgü",
    taboo: ["Şüşə", "Baxmaq", "Əks", "Divar", "Üz"],
    category: "daily"
  },
  {
    target: "Kitab",
    taboo: ["Səhifə", "Oxumaq", "Kitabxana", "Yazıcı", "Vərəq"],
    category: "daily"
  },
  {
    target: "Pul",
    taboo: ["Manat", "Dollar", "Bank", "Cüzdan", "Kart"],
    category: "daily"
  },
  {
    target: "Mətbəx",
    taboo: ["Yemək", "Bişirmək", "Soyuducu", "Tava", "Qab"],
    category: "daily"
  },
  {
    target: "Qələm",
    taboo: ["Dəftər", "Yazmaq", "Mürəkkəb", "Karandaş", "Pozan"],
    category: "daily"
  },
  {
    target: "Hədiyyə",
    taboo: ["Bayram", "Doğum günü", "Qutu", "Sevindirmək", "Almaq"],
    category: "daily"
  },
  {
    target: "Müəllim",
    taboo: ["Məktəb", "Dərs", "Sinif", "Şagird", "Tədris"],
    category: "daily"
  },
  {
    target: "Həkim",
    taboo: ["Xəstəxana", "Ağ xalat", "Dərman", "Müalicə", "İynə"],
    category: "daily"
  },
  {
    target: "Avtomobil",
    taboo: ["Maşın", "Təkər", "Sürət", "Sükan", "Motor"],
    category: "daily"
  },
  {
    target: "Metro",
    taboo: ["Qatar", "Stansiya", "Yeraltı", "Kart", "Bakı"],
    category: "daily"
  },
  {
    target: "Təyyarə",
    taboo: ["Uçmaq", "Səma", "Aeroport", "Pilot", "Bulud"],
    category: "daily"
  },
  {
    target: "Açar",
    taboo: ["Qapı", "Kilid", "Ev", "Metal", "Açmaq"],
    category: "daily"
  },
  {
    target: "Çətir",
    taboo: ["Yağış", "Su", "Bulud", "Payız", "İslamaq"],
    category: "daily"
  },
  {
    target: "Kreslo",
    taboo: ["Oturmaq", "Divan", "Yumşaq", "Ev", "Mebel"],
    category: "daily"
  },
  {
    target: "Çamadan",
    taboo: ["Səyahət", "Paltar", "Yol", "Səfər", "Hava limanı"],
    category: "daily"
  },
  {
    target: "Sabun",
    taboo: ["Su", "Əl", "Yumaq", "Köpük", "Təmiz"],
    category: "daily"
  },
  {
    target: "Yastıq",
    taboo: ["Yuxu", "Yataq", "Baş", "Yumşaq", "Gecə"],
    category: "daily"
  },
  {
    target: "Qulaqlıq",
    taboo: ["Musiqi", "Qulaq", "Telefon", "Səs", "Dinləmək"],
    category: "daily"
  },

  // --- ELM VƏ TEXNOLOGİYA ---
  {
    target: "Kompüter",
    taboo: ["Laptop", "Klaviatura", "Maus", "İnternet", "Ekran"],
    category: "tech"
  },
  {
    target: "İnternet",
    taboo: ["Sayt", "Vayfay", "Şəbəkə", "Kompüter", "Qoşulmaq"],
    category: "tech"
  },
  {
    target: "Kosmos",
    taboo: ["Ulduz", "Planet", "Raket", "Kosmonavt", "Qalaktika"],
    category: "tech"
  },
  {
    target: "Riyaziyyat",
    taboo: ["Rəqəm", "Hesab", "Dərs", "Həndəsə", "Toplamaq"],
    category: "tech"
  },
  {
    target: "Mikroskop",
    taboo: ["Baxmaq", "Böyütmək", "Laboratoriya", "Hüceyrə", "Bakteriya"],
    category: "tech"
  },
  {
    target: "Robot",
    taboo: ["Dəmir", "Süni intellekt", "Proqram", "Maşın", "İnsan"],
    category: "tech"
  },
  {
    target: "Süni İntellekt",
    taboo: ["Kompüter", "Beyin", "Robot", "Texnologiya", "Çat"],
    category: "tech"
  },
  {
    target: "Elektrik",
    taboo: ["Cərəyan", "Naqil", "İşıq", "Rozetka", "Enerji"],
    category: "tech"
  },
  {
    target: "Telefon Zaryadkası",
    taboo: ["Batareya", "Faiz", "Naqil", "Enerji", "Telefon"],
    category: "tech"
  },
  {
    target: "Sayt",
    taboo: ["İnternet", "Link", "Google", "Səhifə", "Ünvan"],
    category: "tech"
  },
  {
    target: "Kosmik Gəmi",
    taboo: ["Ulduz", "Astronavt", "Uçmaq", "Raket", "Kosmos"],
    category: "tech"
  },
  {
    target: "Klaviatura",
    taboo: ["Yazmaq", "Kompüter", "Düymə", "Hərf", "Maus"],
    category: "tech"
  },
  {
    target: "Virus",
    taboo: ["Proqram", "Kompüter", "Xəstəlik", "Antivirus", "Təhlükə"],
    category: "tech"
  },
  {
    target: "Böyüdücü Şüşə",
    taboo: ["Baxmaq", "Lupa", "Böyük", "Kiçik", "Göz"],
    category: "tech"
  },
  {
    target: "Teleskop",
    taboo: ["Ulduz", "Kosmos", "Ay", "Baxmaq", "Planet"],
    category: "tech"
  },

  // --- İDMAN VƏ ƏYLƏNCƏ ---
  {
    target: "Futbol",
    taboo: ["Top", "Qapı", "Qol", "Stadion", "Hakim"],
    category: "sports"
  },
  {
    target: "Şahmat",
    taboo: ["Fiqur", "Taxta", "Şah", "Mat", "Piyada"],
    category: "sports"
  },
  {
    target: "Kino",
    taboo: ["Film", "Teatr", "Popkorn", "Ekran", "Rejissor"],
    category: "sports"
  },
  {
    target: "Velosiped",
    taboo: ["Pedal", "Sürmək", "İki təkər", "Nəqliyyat", "Zəncir"],
    category: "sports"
  },
  {
    target: "Teatr",
    taboo: ["Səhnə", "Aktyor", "Tamaşa", "Bilet", "Kino"],
    category: "sports"
  },
  {
    target: "Basketbol",
    taboo: ["Top", "Səbət", "Hündür", "Tor", "Atmaq"],
    category: "sports"
  },
  {
    target: "Gitar",
    taboo: ["Musiqi", "Alət", "Sim", "Çalmaq", "Akord"],
    category: "sports"
  },
  {
    target: "Karusel",
    taboo: ["Park", "Uşaq", "Fırlanmaq", "Əyləncə", "Atlar"],
    category: "sports"
  },
  {
    target: "Rəqs",
    taboo: ["Musiqi", "Hərəkət", "Toy", "Milli", "Ritmli"],
    category: "sports"
  },
  {
    target: "Bilyard",
    taboo: ["Top", "Kiy", "Masa", "Dəlik", "Yaşıl"],
    category: "sports"
  },
  {
    target: "Tennis",
    taboo: ["Raketka", "Top", "Tor", "Kort", "Masa"],
    category: "sports"
  },
  {
    target: "Domino",
    taboo: ["Daş", "Oyun", "Nöqtə", "Cütlər", "Masa"],
    category: "sports"
  },
  {
    target: "Kart Oyunları",
    taboo: ["Deste", "Tuz", "Qozır", "Qarışdırmaq", "Uduzmaq"],
    category: "sports"
  },
  {
    target: "Konsert",
    taboo: ["Müğənni", "Səhnə", "Musiqi", "Bilet", "İzdiham"],
    category: "sports"
  },
  {
    target: "Sirk",
    taboo: ["Kloun", "Heyvan", "Akrobat", "Alov", "Çadır"],
    category: "sports"
  },

  // --- TƏBİƏT VƏ HEYVANLAR ---
  {
    target: "Pişik",
    taboo: ["Heyvan", "Miyau", "Tük", "Siçan", "Ev"],
    category: "nature"
  },
  {
    target: "İt",
    taboo: ["Hürmək", "Sadiq", "Dost", "Heyvan", "Quyruq"],
    category: "nature"
  },
  {
    target: "Günəş",
    taboo: ["Səma", "Sarı", "İsti", "Yay", "Şüa"],
    category: "nature"
  },
  {
    target: "Yağış",
    taboo: ["Su", "Bulud", "Damla", "Payız", "Göy gurultusu"],
    category: "nature"
  },
  {
    target: "Ayı",
    taboo: ["Meşə", "Bal", "Pəncə", "Heyvan", "Qış yuxusu"],
    category: "nature"
  },
  {
    target: "Gül",
    taboo: ["Çiçək", "Qoxu", "Qızılgül", "Vaza", "Hədiyyə"],
    category: "nature"
  },
  {
    target: "İlan",
    taboo: ["Zəhər", "Sürünən", "Uzun", "Qorxu", "Dəri"],
    category: "nature"
  },
  {
    target: "Delfin",
    taboo: ["Dəniz", "Ağıllı", "Balıq", "Su", "Üzmək"],
    category: "nature"
  },
  {
    target: "Ağac",
    taboo: ["Yarpaq", "Meşə", "Budaq", "Kök", "Yaşıl"],
    category: "nature"
  },
  {
    target: "Qar",
    taboo: ["Qış", "Soyuq", "Ağ", "Dənəcik", "Şaxta"],
    category: "nature"
  },
  {
    target: "Şir",
    taboo: ["Heyvan", "Kral", "Meşə", "Caynaq", "Afrika"],
    category: "nature"
  },
  {
    target: "Göyqurşağı",
    taboo: ["Yağış", "Göy", "Rəng", "Günəş", "Yeddi"],
    category: "nature"
  },
  {
    target: "Kəpənək",
    taboo: ["Uçmaq", "Qanad", "Çiçək", "Rəngbərəng", "Tırtıl"],
    category: "nature"
  },
  {
    target: "Dağ",
    taboo: ["Uca", "Zirvə", "Qar", "Dırmanmaq", "Təpə"],
    category: "nature"
  },
  {
    target: "Külək",
    taboo: ["Hava", "Əsmək", "Yarpaq", "Tufan", "Sərin"],
    category: "nature"
  }
];

// Helper database metadata in Azerbaijani
const categoryNames = {
  all: "Hamısı",
  azerbaijan: "Azərbaycan",
  daily: "Gündəlik Həyat",
  tech: "Elm & Texnologiya",
  sports: "İdman & Əyləncə",
  nature: "Təbiət & Heyvanlar"
};
