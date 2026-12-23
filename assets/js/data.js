/* HATTAT YAPI & MİMARLIK — site içeriği (kaynak: "hattatyapi.com içerik.pdf")
   WordPress'e geçişte: her hizmet = bir sayfa, her proje = "Proje" yazı tipi (CPT) kaydı. */

const SITE = {
  name: "Hattat Yapı & Mimarlık",
  slogan: ["On Yılı Aşkın Deneyim,", "Profesyonel Hizmet ve Güvenilir Çözümler..."],
  tagline: "İnşaat, Renovasyon ve Tedarikte Güvenilir Çözüm Ortağınız.",
  phone: "0551 854 77 68",
  phoneHref: "+905518547768",
  email: "hattatyapivemimarlik@gmail.com",
  instagram: "hattatyapivemimarlik",
  address: ["İstasyon Mahallesi, İstasyon Caddesi", "No: 183 A Blok", "Tuzla, İSTANBUL"],
};

/* ---- Çizgi ikonlar (48x48, stroke) ---- */
const ICONS = {
  crane:'<path d="M10 42V8h4v34M6 42h14M14 10h28l-4 6H14M30 16v10M27 26h6v5h-6z"/><path d="M10 14l4 4M10 22l4 4M10 30l4 4"/>',
  trowel:'<path d="M8 30l14-14 10 10-14 14H8z"/><path d="M27 21l9-9a3 3 0 014 4l-9 9"/><path d="M8 40h12"/>',
  bolt:'<path d="M26 4L10 27h12l-2 17 16-23H24z"/>',
  pipe:'<path d="M6 16h20a6 6 0 016 6v20M6 24h18v18"/><circle cx="36" cy="12" r="6"/><path d="M36 9v6M33 12h6"/>',
  factory:'<path d="M4 42V22l10 6v-6l10 6v-6l10 6V8h8v34z"/><path d="M10 34h4M20 34h4M30 34h4"/>',
  flame:'<path d="M24 44c-8 0-13-5-13-12 0-9 9-12 8-22 6 3 10 9 9 15 2-1 4-4 4-6 4 4 5 8 5 13 0 7-5 12-13 12z"/><path d="M24 44c-3 0-5-2-5-5 0-4 5-6 5-10 3 3 5 6 5 10 0 3-2 5-5 5z"/>',
  tree:'<path d="M24 44V26M24 32l-6-5M24 30l6-6"/><path d="M14 26a10 10 0 1120 0z" transform="translate(0 -4)"/><path d="M6 44h36"/>',
  plan:'<rect x="10" y="6" width="28" height="36"/><path d="M18 6v4h12V6M16 20h16M16 27h16M16 34h10"/>',
  home:'<path d="M6 22L24 7l18 15M11 18v24h26V18"/><path d="M20 42V30h8v12"/>',
  sofa:'<path d="M8 22v-6a4 4 0 014-4h24a4 4 0 014 4v6"/><path d="M4 26a4 4 0 018 0v6h24v-6a4 4 0 018 0v10H4z"/><path d="M8 36v4M40 36v4"/>',
  plug:'<path d="M18 4v10M30 4v10M12 14h24v8a12 12 0 01-24 0z"/><path d="M24 34v10"/>',
  floor:'<path d="M4 40l10-24h20l10 24z"/><path d="M14 16l-3 24M24 16v24M34 16l3 24M8 30h32M11 23h26"/>',
  ceiling:'<path d="M4 8h40M10 8v6h28V8"/><path d="M24 14v8"/><path d="M16 32a8 8 0 0116 0z"/><path d="M18 38l-2 4M24 38v5M30 38l2 4"/>',
  faucet:'<path d="M10 20h16a8 8 0 018 8v2"/><path d="M14 20v-6h8v6M10 14h16"/><path d="M34 34v2M34 40v2"/><path d="M6 44h36"/>',
  door:'<path d="M12 44V6h24v38M6 44h36"/><circle cx="30" cy="26" r="1.5"/>',
  window:'<rect x="8" y="6" width="32" height="36"/><path d="M24 6v36M8 24h32"/>',
  roof:'<path d="M4 24L24 8l20 16"/><path d="M10 20v22h28V20M34 13V6h5v11"/><path d="M19 42V32h10v10"/>',
  wrench:'<path d="M30 6a10 10 0 00-9 14L6 35l7 7 15-15A10 10 0 0042 18l-6 6-6-2-2-6 6-6a10 10 0 00-4-4z"/>',
  marble:'<path d="M6 10h36v28H6z"/><path d="M6 22c8 0 10-8 18-8M14 38c2-8 10-10 14-16s8-4 14-4M28 38c2-4 6-6 14-6"/>',
  brick:'<path d="M4 10h40v28H4zM4 19h40M4 28h40M16 10v9M32 10v9M10 19v9M24 19v9M38 19v9M16 28v10M32 28v10"/>',
  bath:'<path d="M4 24h40v6a10 10 0 01-10 10H14A10 10 0 014 30z"/><path d="M10 24V10a4 4 0 018 0v1M12 40l-2 4M36 40l2 4"/>',
  bulb:'<path d="M18 34a12 12 0 1112 0v4H18z"/><path d="M19 42h10M24 22v12M20 26l4-4 4 4"/>',
  gear:'<circle cx="24" cy="24" r="6"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M10 38l4-4M34 14l4-4"/><circle cx="24" cy="24" r="14"/>',
  hammer:'<path d="M20 10l12 12M14 16l10-10 12 6-6 6M26 22L8 40l-4-4 18-18"/>',
  panel:'<rect x="6" y="6" width="36" height="36"/><path d="M14 6v36M22 6v36M30 6v36"/>',
  truck:'<path d="M4 12h24v20H4zM28 20h9l7 7v5H28z"/><circle cx="12" cy="36" r="4"/><circle cx="36" cy="36" r="4"/>',
  search:'<circle cx="21" cy="21" r="13"/><path d="M31 31l12 12"/>',
  doc:'<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8M18 22h14M18 29h14M18 36h8"/>',
  check:'<circle cx="24" cy="24" r="19"/><path d="M15 24l6 6 12-12"/>',
  cart:'<path d="M4 8h6l5 24h23l4-16H13"/><circle cx="18" cy="39" r="3"/><circle cx="34" cy="39" r="3"/>',
  shield:'<path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z"/><path d="M17 24l5 5 9-10"/>',
};
const icon = (k) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]||ICONS.check}</svg>`;

/* ---- Hizmetler ---- */
const SERVICES = {
  taahhut: {
    title: "Taahhüt",
    menu: "Taahhüt Hizmetleri",
    quote: "Güçlü Organizasyon, Güvenilir Çözümler, Kaliteli Uygulama.",
    hero: "assets/video/taahhut-hizmet.jpg",
    heroVideo: "assets/video/taahhut-hizmet.mp4",
    card: "assets/img/bina-pekdemir.jpg",
    intro: [
      "Sektör tecrübemizin getirdiği deneyim ile farklı ölçek ve ihtiyaçlara yönelik taahhüt hizmetleri kapsamında projelerin planlama, organizasyon, uygulama ve teslimat süreçlerini profesyonel bir yaklaşımla tek çatı altında yönetmekte; inşaat, mimari uygulama, mekanik ve elektrik tesisatları ile ince işler başta olmak üzere, farklı disiplinleri bir araya getirerek anahtar teslim çözümler sunmaktayız.",
      "Her projede kalite standartlarını, iş güvenliğini, bütçe kontrolünü ve zamanında teslim prensibini ön planda tutuyoruz. Deneyimli ekiplerimiz ve güçlü tedarik ağımızla, işverenlerimizin ihtiyaçlarına uygun, sürdürülebilir ve etkin çözümler geliştiriyor; planlamadan teslimata kadar her aşamada güvenilir iş ortağınız olmayı hedefliyoruz."
    ],
    items: [
      {t:"Kaba Yapı ve İnşaat İşleri", i:"crane", img:"rev-kaba-yapi", l:["Betonarme yapı uygulamaları","Çelik konstrüksiyon işleri","Temel ve altyapı uygulamaları","Duvar, kalıp ve beton işleri","Çatı ve cephe konstrüksiyonları"]},
      {t:"Mimari Yapı Elemanları ve İnce Yapı İşleri", i:"trowel", img:"taahhut-7", l:["Alçı ve sıva uygulamaları","Boya ve dekoratif kaplamalar","Seramik ve doğal taş uygulamaları","Zemin ve duvar kaplamaları","Asma tavan ve bölme duvar sistemleri","Kapı, pencere ve doğrama işleri"]},
      {t:"Elektrik Taahhüt İşleri", i:"bolt", img:"rev-elektrik-taahhut", l:["Kuvvetli akım tesisatları","Zayıf akım sistemleri","Aydınlatma sistemleri","Elektrik dağıtım panoları","Kablo taşıma ve altyapı sistemleri","Topraklama"]},
      {t:"Mekanik Tesisat Taahhüt İşleri", i:"pipe", img:"rev-mekanik-tesisat", l:["Isıtma ve soğutma sistemleri","Klima ve havalandırma sistemleri","Temiz ve pis su tesisatları","Yangın söndürme tesisatları","Basınçlı hava ve gaz tesisatları","Pompa ve hidrofor sistemleri"]},
      {t:"Endüstriyel Tesis ve Altyapı İşleri", i:"factory", img:"rev-endustriyel", l:["Fabrika ve üretim tesisi uygulamaları","Endüstriyel borulama","Çelik platform ve konstrüksiyon","Makine ve ekipman montajı","Saha altyapı ve drenaj sistemleri","Teknik tesis ve yardımcı işletme sistemleri"]},
      {t:"Yangın Güvenliği ve Koruma Sistemleri", i:"flame", img:"rev-yangin", l:["Yangın algılama ve alarm sistemleri","Sprinkler tesisatları","Yangın dolapları ve hidrant sistemleri","Duman tahliye sistemleri","Acil durum yönlendirme sistemleri"]},
      {t:"Çevre Düzenleme ve Saha Uygulamaları", i:"tree", img:"taahhut-3", l:["Peyzaj ve çevre düzenleme","Otopark ve saha betonları","Yol ve yaya yolu uygulamaları","İstinat duvarları","Saha drenaj ve yağmur suyu sistemleri","Dış mekân aydınlatma"]},
      {t:"Proje Yönetimi ve Anahtar Teslim Taahhüt", i:"plan", img:"rev-proje-yonetimi", l:["Proje planlama ve organizasyon","İş programı oluşturma","Alt yüklenici koordinasyonu","Saha ve uygulama yönetimi","Maliyet ve bütçe kontrolü","Test, devreye alma ve teslim süreçleri"]},
    ],
    process: [
      ["Planlama","Proje ihtiyaçlarını, kapsamını, bütçesini ve iş takvimini belirleyerek sürecin yapılandırılması."],
      ["Organizasyon","Gerekli ekip, ekipman ve malzeme kaynaklarının planlanarak uygulama sürecine hazır hale getirilmesi."],
      ["Uygulama","Projenin, belirlenen teknik şartnamelere, kalite standartlarına ve iş programına uygun şekilde hayata geçirilmesi."],
      ["Kontrol","Uygulama süresi boyunca kalite, iş güvenliği ve teknik uygunluk kontrollerinin titizlikle gerçekleştirilmesi."],
      ["Teslimat","Tamamlanan projenin gerekli kontrollerin yapılmasının ardından, belirlenen süre ve kalite standartlarına uygun şekilde teslim edilmesi."],
    ],
    whyLead: "Projelerinizde kaliteyi, güveni ve profesyonel yaklaşımı bir araya getiriyoruz.",
    why: [
      ["Uçtan Uca Yönetim","Planlamadan teslimata bütüncül yaklaşım."],
      ["Güçlü Tedarik Ağı","Geniş üretici ve tedarikçi ilişkileri."],
      ["Kalite Odaklılık","Teknik gerekliliklere uygun uygulama."],
      ["Maliyet Kontrolü","Verimli bütçe ve kaynak yönetimi."],
      ["Planlı Teslimat","İş programına uygun süreç takibi."],
      ["Çözüm Odaklılık","İhtiyaca özel uygulanabilir çözümler."],
      ["Uzman İş Ortakları","Farklı disiplinlerde koordinasyon."],
      ["İş Güvenliği","Güvenli ve kontrollü uygulama."],
    ],
  },

  tadilat: {
    title: "Tadilat & Renovasyon",
    menu: "Tadilat & Renovasyon",
    quote: "Mekânlara Yeni Bir Kimlik, Yaşam Alanlarına Yeni Bir Değer.",
    hero: "assets/video/tadilat-hizmet.jpg",
    heroVideo: "assets/video/tadilat-hizmet.mp4",
    card: "assets/img/mutfak-1.jpg",
    intro: [
      "Hattat Yapı & Mimarlık olarak, mevcut yapıların ve yaşam alanlarının ihtiyaçlarına uygun şekilde yenilenmesi, modernize edilmesi ve işlevselliğinin artırılması amacıyla kapsamlı tadilat ve renovasyon hizmetleri sunmaktayız.",
      "Sektör tecrübemiz ve profesyonel uygulama anlayışımızla; konut, ofis, ticari alan ve endüstriyel mekânlarda gerçekleştirilen yenileme çalışmalarının keşif, projelendirme, planlama, malzeme tedariği ve uygulama süreçlerini bütüncül bir yaklaşımla tek çatı altında yönetiyoruz.",
      "Mimari tasarım ve iç mekân uygulamalarından elektrik ve mekanik tesisat yenilemelerine, zemin ve duvar kaplamalarından mobilya ve dekorasyon çözümlerine kadar farklı disiplinleri bir araya getirerek mekânların ihtiyaçlarına özel çözümler geliştiriyoruz.",
      "Her projede estetik, işlevsellik, kalite ve bütçe dengesini gözetiyor; mevcut alanın potansiyelini en verimli şekilde değerlendirerek kullanıcı beklentilerine uygun, modern ve uzun ömürlü yaşam alanları oluşturmayı hedefliyoruz."
    ],
    items: [
      {t:"Komple Tadilat ve Anahtar Teslim Renovasyon", i:"home", img:"salon-1", l:["Daire ve villa komple tadilat uygulamaları","Ofis ve iş yeri yenileme çalışmaları","Mağaza ve ticari alan renovasyonu","Otel, restoran ve sosyal alan yenilemeleri","Mevcut yapıların kapsamlı modernizasyonu","Anahtar teslim tadilat ve renovasyon projeleri"]},
      {t:"Mimari ve İç Mekân Yenileme", i:"sofa", img:"rev-ic-mekan", l:["İç mekân tasarım ve konsept geliştirme","Salon, yatak odası ve yaşam alanı yenilemeleri","Mutfak tasarım ve renovasyon uygulamaları","Banyo ve ıslak hacim yenilemeleri","Antre, koridor ve ortak alan düzenlemeleri","Mekânsal bölme ve kullanım alanı düzenlemeleri"]},
      {t:"Mekanik, Elektrik ve Altyapı Uygulamaları", i:"plug", img:"rev-elektrik-altyapi", l:["Elektrik ve su tesisatı yenileme","Aydınlatma tasarımı ve LED sistemleri","Anahtar, priz ve elektrik panosu değişimleri","Akıllı ev ve otomasyon sistemleri","Temiz ve pis su tesisatı uygulamaları","Isıtma, soğutma ve havalandırma sistemleri","Klima ve yerden ısıtma uygulamaları","Sıhhi tesisat ve armatür değişimleri","Su yalıtımı ve nem izolasyonu","Gider ve drenaj sistemleri"]},
      {t:"Zemin Kaplama Sistemleri", i:"floor", img:"rev-zemin", l:["Seramik ve porselen kaplama uygulamaları","Doğal taş ve mermer kaplamalar","Parke, laminat ve vinil zemin uygulamaları"]},
      {t:"Tavan Uygulamaları", i:"ceiling", img:"rev-tavan", l:["Duvar paneli ve dekoratif kaplamalar","Alçı, sıva ve boya uygulamaları","Asma tavan ve gizli aydınlatma sistemleri","Kartonpiyer ve dekoratif tavan uygulamaları"]},
      {t:"Mutfak ve Banyo: Mobilya, Vitrifiye ve Armatür", i:"faucet", img:"rev-mutfak-banyo", l:["Mutfak dolabı ve tezgâh yenileme","Banyo dolabı ve lavabo üniteleri","Duş alanı ve duşakabin uygulamaları","Vitrifiye ve armatür değişimleri","Özel ölçü mobilya ve depolama çözümleri"]},
      {t:"Kapı, Pencere ve Mimari Yapı Elemanı Yenilemeleri", i:"door", img:"lake-1", l:["İç kapı ve giriş kapısı değişimleri","PVC ve alüminyum doğrama uygulamaları","Pencere ve cam sistemleri yenileme","Mutfak ve banyo mobilyaları","Gardırop, vestiyer ve portmanto uygulamaları","Özel tasarım sabit mobilya imalatları","Ahşap, lake ve dekoratif yüzey uygulamaları"]},
      {t:"Cephe, Çatı ve Yapısal Yenileme", i:"roof", img:"taahhut-7", l:["Dış cephe yenileme ve kaplama","Mantolama ve ısı yalıtımı","Çatı kaplama ve izolasyon uygulamaları","Teras ve balkon renovasyonu","Su ve nem yalıtımı","Sıva, boya ve cephe onarımları","Gerekli projelendirme ve teknik değerlendirme kapsamında yapısal onarım uygulamaları"]},
      {t:"Bakım, Onarım ve Restorasyon", i:"wrench", img:"rev-bakim-onarim", l:["Genel yapı bakım ve onarım çalışmaları","Çatlak ve yüzey hasarlarının giderilmesi","Su kaçağı ve nem kaynaklı sorunların giderilmesi","Kapı, pencere ve doğrama onarımları","Zemin ve duvar yüzeylerinin yenilenmesi","Mevcut yapı elemanlarının iyileştirilmesi","Eski yapıların mimari özellikleri korunarak yenilenmesi"]},
    ],
    process: [
      ["Ücretsiz Ön Keşif",""],
      ["İhtiyaç & İstek Analizi",""],
      ["Temel 3D Model Çalışması & Ön Teklif",""],
      ["Net Keşif, Anlaşma & Son Teklif",""],
      ["Malzeme Seçimleri & Showroom Deneyimi",""],
      ["Detaylı 3D Çizimler & Proje Takvimi Oluşturulması",""],
      ["Şantiye - Montaj Süreci, Kontroller & Teslim",""],
    ],
    whyLead: "Hayalinizdeki mekânları, profesyonel çözümlerle hayata geçiriyoruz.",
    why: [
      ["10 Yılı Aşkın Sektör Deneyimi","Yapı ve tadilat sektöründeki deneyimimizle farklı ihtiyaçları doğru analiz ediyor, projelere profesyonel bir bakış açısıyla yaklaşıyoruz."],
      ["Tasarım ve Uygulama Bir Arada","Tasarım kararlarından üretime ve saha uygulamalarına kadar tüm süreçleri birbiriyle uyumlu şekilde tek çatı altında buluşturarak hayal edilen mekânları gerçeğe dönüştürüyoruz."],
      ["Geniş Ürün ve Malzeme Seçenekleri","Showroomumuz ve güçlü tedarik ağımız sayesinde farklı bütçe ve beklentilere uygun malzeme, renk, doku ve ürün alternatifleri sunuyoruz."],
      ["Üretim ve Uygulama Gücü","Kendi üretim atölyemiz ve profesyonel uygulama yaklaşımımızla projelere özel çözümler geliştiriyor, detaylara önem veriyoruz."],
      ["Maliyet ve Süreç Yönetimi","Proje kapsamına uygun bütçe planlaması yapıyor, malzeme ve uygulama süreçlerini kontrollü şekilde yönetiyoruz."],
      ["Kaliteli Malzeme ve İşçilik","Malzeme seçiminden uygulamanın son aşamasına kadar kaliteyi ön planda tutarak uzun ömürlü ve işlevsel mekânlar oluşturmayı hedefliyoruz."],
      ["Müşteri Memnuniyeti","Projenin her aşamasında müşterilerimizin beklenti ve ihtiyaçlarını dikkate alıyor, şeffaf iletişim ve çözüm odaklı hizmet anlayışını benimsiyoruz."],
    ],
  },

  tedarik: {
    title: "Tedarik",
    menu: "Tedarik Hizmetleri",
    quote: "Kaliteli Ürün, Güvenilir Tedarik, Sürdürülebilir İş Birliği.",
    hero: "assets/video/tedarik-hizmet.jpg",
    heroVideo: "assets/video/tedarik-hizmet.mp4",
    card: "assets/img/kahve-1.jpg",
    intro: [
      "İnşaat, taahhüt ve renovasyon projelerinin ihtiyaç duyduğu yapı malzemeleri, teknik ekipmanlar ve dekoratif ürünlerin tedarikini gerçekleştiriyoruz.",
      "Geniş tedarikçi ağımız, üretici ve distribütör iş birliklerimiz sayesinde müşterilerimize farklı ürün gruplarında rekabetçi fiyat avantajları ve alternatif çözümler sunuyoruz.",
      "Proje ihtiyaçlarına uygun ürünlerin belirlenmesinden fiyat araştırmasına, satın alma süreçlerinden lojistik ve teslimat organizasyonuna kadar tüm aşamaları titizlikle yönetiyoruz.",
      "Amacımız; kaliteli ürünleri doğru fiyatlarla, zamanında ve güvenilir şekilde müşterilerimizle buluşturmaktır."
    ],
    items: [
      {t:"Mermer, Doğal Taş ve Seramik Ürünleri", i:"marble", img:"rev-mermer", l:["Doğal mermer ve granit","Porselen ve seramik ürünler","Kuvars ve kompoze taşlar","Dekoratif taş kaplamalar","Tezgâh ve özel ölçü taş ürünleri"]},
      {t:"İnşaat ve Yapı Malzemeleri", i:"brick", img:"rev-yapi-malzeme", l:["Çimento ve hazır harçlar","Demir ve çelik ürünleri","Alçı, sıva ve yapı kimyasalları","Yalıtım malzemeleri","Tuğla, gazbeton ve yapı elemanları"]},
      {t:"Banyo, Mutfak ve Vitrifiye Ürünleri", i:"bath", img:"rev-vitrifiye", l:["Klozet ve lavabo","Batarya ve armatürler","Duş sistemleri","Küvet ve duş tekneleri","Mutfak eviyeleri ve aksesuarları"]},
      {t:"Elektrik ve Aydınlatma Ürünleri", i:"bulb", img:"rev-aydinlatma", l:["Elektrik kabloları","Anahtar ve priz grupları","Elektrik panoları ve şalt malzemeleri","LED ve dekoratif aydınlatma","Elektrik tesisat ekipmanları","Tesisat malzemeleri | Fiş, sensör, kroşe, priz çeşitleri"]},
      {t:"Mekanik Tesisat ve Teknik Ekipmanlar", i:"gear", img:"lake-2", l:["Boru ve bağlantı elemanları","Vana ve pompa sistemleri","Klima ve havalandırma ekipmanları","Isıtma ve soğutma ürünleri","Mekanik tesisat malzemeleri"]},
      {t:"Mimari Yapı Elemanları ve Dekoratif Ürünler", i:"panel", img:"rev-mimari-eleman", l:["İç mekân kapıları","Laminat ve parke ürünleri","Duvar panelleri","Alüminyum ve cam sistemleri","Dekoratif kaplama ürünleri"]},
      {t:"Hırdavat, El Aletleri ve İş Güvenliği", i:"hammer", img:"rev-is-guvenligi", l:["El aletleri ve elektrikli ekipmanlar","Bağlantı elemanları","Montaj ekipmanları","İş güvenliği malzemeleri","Teknik sarf malzemeleri"]},
    ],
    process: [
      ["İhtiyaç ve Talep Analizi",""],
      ["Ürün ve Tedarikçi Araştırması",""],
      ["Tekliflendirme ve Onay",""],
      ["Satın Alma ve Tedarik",""],
      ["Lojistik ve Sevkiyat",""],
      ["Kontrol ve Teslimat",""],
    ],
    whyLead: "Tedarik sürecinizde doğru ürünü, doğru fiyatla, zamanında buluşturuyoruz.",
    why: [
      ["Ürün Araştırma ve Fiyatlandırma","Proje ihtiyaçlarına uygun ürünlerin araştırılması, alternatiflerin değerlendirilmesi ve rekabetçi fiyat tekliflerinin oluşturulması."],
      ["Üretici ve Tedarikçi İş Birlikleri","Üretici, toptancı ve distribütörlerle kurulan ticari ilişkiler sayesinde farklı ürün gruplarına erişim sağlanması."],
      ["Satın Alma ve Ürün Temini","Müşteri taleplerine uygun ürünlerin satın alınması, sipariş süreçlerinin yönetilmesi ve satışa sunulması."],
      ["Lojistik ve Teslimat Organizasyonu","Tedarik edilen ürünlerin proje lokasyonlarına ulaştırılması ve teslimat süreçlerinin koordinasyonu."],
    ],
  },
};

/* ---- Projeler (künye: PDF 2.3) — [eklenecek] alanlar firmadan gelecek bilgilerle doldurulacak ---- */
const TBD = "[eklenecek]";
const PROJECTS = [
  {id:"pekdemir-konut", name:"Pekdemir İnşaat Konut Projesi", client:"Pekdemir İnşaat", loc:TBD, type:"Taahhüt", status:"Tamamlandı",
   scope:"Konut yapısının kaba ve ince işleri, cephe uygulamaları ve anahtar teslim taahhüdü", works:["Temel ve betonarme uygulamaları","Cephe kaplama ve doğrama işleri","Mekanik ve elektrik tesisatları","Çevre düzenleme ve saha uygulamaları"],
   cover:"bina-pekdemir", imgs:["bina-pekdemir","taahhut-1","taahhut-6","taahhut-7","taahhut-2","taahhut-3","taahhut-4","taahhut-5"], video:"pekdemir-insaat"},
  {id:"pekdemir-yeni", name:"Pekdemir İnşaat Yeni Konut Projesi", client:"Pekdemir İnşaat", loc:TBD, type:"Taahhüt", status:"Devam ediyor",
   scope:"Hafriyat, temel ve kaba yapı aşamaları", works:["Hafriyat ve saha hazırlığı","Temel uygulamaları","Kaba yapı işleri"],
   cover:"poster:pekdemir-temel", imgs:[], video:"pekdemir-temel"},
  {id:"villa-mutfak", name:"Villa Mutfak Yenileme", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Mutfak hacminin komple yenilenmesi", works:["Söküm ve altyapı yenileme","Özel ölçü mutfak dolapları","Tezgâh ve armatür uygulamaları","Gizli LED aydınlatma"],
   cover:"poster:villa-mutfak", imgs:[], video:"villa-mutfak"},
  {id:"beyaz-mutfak", name:"Klasik Beyaz Mutfak Renovasyonu", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Mutfak tasarımı ve renovasyonu", works:["Lake kapaklı özel ölçü dolaplar","Cam vitrinli üst dolaplar","Mermer görünümlü tezgâh ve tezgâh arası","Gizli aydınlatmalı asma tavan"],
   cover:"mutfak-1", imgs:["mutfak-1","mutfak-2","mutfak-3","mutfak-4","mutfak-5","mutfak-6","mutfak-8","mutfak-9","mutfak-10","mutfak-11"]},
  {id:"salon-tv", name:"Salon Yenileme & TV Ünitesi", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Yaşam alanı yenileme ve özel tasarım TV ünitesi", works:["Ahşap kaplamalı özel tasarım TV duvarı","Gizli aydınlatmalı asma tavan","Balıksırtı parke uygulaması","Boya ve dekoratif kaplamalar"],
   cover:"rev-tv-unitesi", imgs:["salon-1","salon-2","rev-tv-unitesi","salon-4","salon-5","salon-6"], video:"salon-tv"},
  {id:"kahve-kosesi", name:"Kahve Köşesi", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Özel ölçü kahve köşesi tasarım ve uygulaması", works:["Lake kapaklı dolaplar","Gizli LED sistemi","Cam kapaklı üst modüller","Tezgâh uygulaması"],
   cover:"kahve-1", imgs:["kahve-1","kahve-2","kahve-3","kahve-4","kahve-5","kahve-6"], video:"kahve-kosesi"},
  {id:"lake-dolap", name:"Lake Makina Dolabı & Lake Kapı", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Islak hacim düzenlemesi ve özel ölçü mobilya", works:["Lake makina dolabı","Lake iç kapılar","Özel ölçü depolama çözümleri"],
   cover:"lake-1", imgs:["lake-1","lake-2"], video:"banyo-makina-dolabi"},
  {id:"gri-mutfak", name:"Modern Gri Mutfak", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Mutfak renovasyonu", works:["Mat lake ve ahşap dokulu dolaplar","Cam vitrin modülleri","Tezgâh ve tezgâh arası uygulamaları"],
   cover:"mutfak2-1", imgs:["mutfak2-1","mutfak2-2"], video:"anasayfa-2"},
  {id:"veteriner", name:"Veteriner Kliniği Renovasyonu", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Ticari alan renovasyonu", works:["Cam bölme sistemleri","Zemin kaplama","Aydınlatma ve elektrik tesisatı"],
   cover:"poster:veteriner", imgs:[], video:"veteriner"},
  {id:"ahsap-tv", name:"Ahşap TV Ünitesi", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Özel tasarım TV ünitesi imalat ve montajı", works:["Ahşap lambri duvar paneli","Gizli LED aydınlatma","Özel ölçü TV sehpası"],
   cover:"poster:ahsap-tv", imgs:[], video:"ahsap-tv"},
  {id:"daire-tadilat", name:"Daire Komple Tadilat", client:TBD, loc:TBD, type:"Tadilat", status:"Tamamlandı",
   scope:"Komple tadilat ve anahtar teslim renovasyon", works:["Söküm ve yeniden planlama","Asma tavan ve aydınlatma","Açık mutfak uygulaması","Zemin ve duvar kaplamaları"],
   cover:"poster:tadilat-tanitim", imgs:[], video:"tadilat-tanitim"},
];
const imgSrc = (k) => k.startsWith("poster:") ? `assets/video/${k.slice(7)}.jpg` : `assets/img/${k}.jpg`;

/* ---- Markalar (tadilatehli.com/urun-markalari listesi + firmadan gelecek ekler) ---- */
const BRANDS = ["AGT","Akm Dekor","Artema","Atadoor","Çamsan","Eca","Ege Door Orman Ürünleri","Kastamonu Entegre","Lamar Porselen","NG Kütahya Seramik","Seramiksan","Termorad","VitrA","Yıldız Entegre","Yurtbay Seramik"];
/* Marka logoları — ÖNİZLEME: markaların kendi sitelerinden bağlantı. WordPress'e geçerken logolar medya kütüphanesine yüklenecek.
   Logo bulunamayanlar yazı olarak gösterilir. */
const BRAND_LOGOS = {
  "AGT": "https://www.agt.com.tr/_assets/images/logo/agt-logo.svg",
  "Akm Dekor": "https://www.akmdekor.com/image/catalog/akmdekorlogo.png",
  "Artema": "https://www.artema.com.tr/medias/sys_master/images/he3/haa/66552884297758/logo.554f35dd/logo.554f35dd.png",
  "Çamsan": "https://www.camsanentegre.com/idea/rq/78/themes/selftpl_696b8a7689353/assets/uploads/logo.png",
  "Eca": "https://eca.com.tr/storage/logo/eca-kurumsal-logo-2026.svg",
  "Ege Door Orman Ürünleri": "assets/img/marka-ege-door.png",
  "Kastamonu Entegre": "https://www.kastamonuentegre.com/uploads/2026/07/26-ke-001-logo-tam-boyut-1_op.webp",
  "Lamar Porselen": "https://lamarporselen.com/asset/img/common/logo-header.svg",
  "Seramiksan": "https://www.seramiksan.com.tr/assets/images/seramiksan-white-shine.svg",
  "Termorad": "https://www.termorad.com.tr/images/logo-black-tr.svg",
  "VitrA": "https://www.vitra.com.tr/medias/sys_master/images/hfc/h3d/10775580606494/vitra-logo/vitra-logo.svg",
  "Yurtbay Seramik": "https://www.yurtbayseramik.com/assets/images/logo-renkli.svg",
};
const BRAND_BOXED = ["Eca", "Kastamonu Entegre"]; // beyaz kutulu logolar — ters çevrilerek gösterilir
const brandHTML = (b) => BRAND_LOGOS[b]
  ? `<div class="brand" title="${b}"><img${BRAND_BOXED.includes(b) ? ' class="inv"' : ""} src="${BRAND_LOGOS[b]}" alt="${b}" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(document.createTextNode('${b}'))"></div>`
  : `<div class="brand">${b}</div>`;

/* ---- E-Katalog: m = marka, t = ad, c = ürün grubu, f = assets/katalog/ içindeki dosya adı (.pdf + .jpg kapak), s = sayfa ---- */
const KATALOGLAR = [
  {m:"AGT", t:"Dekoratif Duvar Paneli ve Profil", c:"Duvar Paneli", f:"agt-dekoratif-duvar-paneli", s:30},
  {m:"AGT", t:"Kapak Malzemeleri", c:"Kapak Malzemesi", f:"agt-kapak-malzemeleri", s:24},
  {m:"AGT", t:"Supramat Panel", c:"Kapak Malzemesi", f:"agt-supramat", s:6},
  {m:"AGT", t:"Parke Koleksiyonları", c:"Parke", f:"agt-parke", s:100},
  {m:"AGT", t:"Süpürgelik", c:"Süpürgelik", f:"agt-supurgelik", s:6},
  {m:"Artema", t:"Armatürler ve Duş Sistemleri", c:"Banyo ve Armatür", f:"artema-armatur-dus", s:73},
  {m:"Artema", t:"Eviye Bataryaları", c:"Banyo ve Armatür", f:"artema-eviye-bataryalari", s:56},
  {m:"Belenco", t:"Kuvars Yüzey Kaplamaları", c:"Tezgâh", f:"belenco-kuvars", s:31},
  {m:"Coante", t:"Arteo The Prestige", c:"Tezgâh", f:"coante-arteo-prestige", s:133},
  {m:"Coante", t:"Krearte Koleksiyonu", c:"Tezgâh", f:"coante-krearte", s:26},
  {m:"Coante", t:"The Prestige", c:"Tezgâh", f:"coante-prestige", s:39},
  {m:"Çamsan", t:"Parkelam Laminat Parke", c:"Parke", f:"camsan-parkelam", s:107},
  {m:"Kastamonu Entegre", t:"Acrylic Panel", c:"Kapak Malzemesi", f:"kastamonu-akrilik-panel", s:37},
  {m:"Kastamonu Entegre", t:"Glossmax", c:"Kapak Malzemesi", f:"kastamonu-glossmax", s:29},
  {m:"Kastamonu Entegre", t:"GlossMax Pro", c:"Kapak Malzemesi", f:"kastamonu-glossmax-pro", s:24},
  {m:"Kastamonu Entegre", t:"Mattplus", c:"Kapak Malzemesi", f:"kastamonu-mattplus", s:33},
  {m:"Kastamonu Entegre", t:"Floorpan Laminat Parke", c:"Parke", f:"kastamonu-floorpan-parke", s:123},
  {m:"Lamar Porselen", t:"Porselen Tezgâh", c:"Tezgâh", f:"lamar-porselen-tezgah", s:50},
  {m:"VitrA", t:"Grid Banyo Mobilyaları", c:"Banyo ve Armatür", f:"vitra-grid-banyo", s:140},
  {m:"Yıldız Entegre", t:"Lak Panel", c:"Kapak Malzemesi", f:"yildiz-lak-panel", s:84},
  {m:"Yıldız Entegre", t:"Variodor Mono Lake Kapı 2026", c:"Kapı", f:"yildiz-variodor-mono", s:60},
  {m:"Yıldız Entegre", t:"Variodor Kapı Koleksiyonu 2025", c:"Kapı", f:"yildiz-variodor-kapi-2025", s:120},
  {m:"Yıldız Entegre", t:"VarioClic Concept Parke 2024", c:"Parke", f:"yildiz-varioclic-concept-2024", s:332},
  {m:"Yurtbay Seramik", t:"Novelties · Cersaie 2026", c:"Seramik", f:"yurtbay-seramik", s:66},
];
const KATALOG_MARKALAR = [...new Set(KATALOGLAR.map((k) => k.m))];
const katUrl = (m) => `e-katalog.html?m=${encodeURIComponent(m)}`;

/* ---- Anasayfa: Neden Bizimle Çalışmalısınız (PDF bölüm 3) ---- */
const WHY_HOME = [
  "10 Yılı Aşkın Sektörel Bilgi ve Tecrübe",
  "Planlamadan Teslimata Tek Çatı Altında Bütünleşik Proje Yaklaşımı",
  "Kaliteli Malzeme ve Profesyonel İşçilik",
  "Deneyimli Teknik Ekip",
  "Güçlü Tedarik Ağı",
  "Maliyet Kontrolü",
  "Güvenilir Çözüm",
  "Zamanında Teslim",
];
const WHY_ICONS = ["check","home","marble","gear","truck","doc","shield","plan"];

/* ---- Nasıl Çalışıyoruz (PDF bölüm 5) ---- */
const HOW = [
  ["İhtiyaç Analizi ve Keşif","Projenizi ve beklentilerinizi dinliyor, mevcut alanı değerlendiriyor ve ihtiyaçlarınızı belirliyoruz."],
  ["Projelendirme ve Planlama","İş kapsamını, kullanılacak malzemeleri, bütçeyi ve uygulama takvimini belirleyerek süreci planlıyoruz."],
  ["Tedarik ve Organizasyon","Projeye uygun malzeme ve ekipmanların teminini gerçekleştiriyor, tüm süreçleri koordineli şekilde yönetiyoruz."],
  ["Uygulama ve Taahhüt","Planlanan çalışmaları uzman ekiplerimizle, iş güvenliği ve kalite standartlarını gözeterek hayata geçiriyoruz."],
  ["Kontrol ve Teslim","Tamamlanan işleri kontrol ediyor, belirlenen kapsam doğrultusunda projeyi eksiksiz şekilde teslim ediyoruz."],
];
