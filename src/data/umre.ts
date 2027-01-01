const included = [
  'Gidiş-dönüş uçak bileti',
  'Umre vizesi ve vize kapsamındaki sigorta',
  'Mekke ve Medine’de konaklama',
  'Bursa çıkışlı gidiş-dönüş havalimanı transferi',
  'İstanbul’da havalimanında karşılama ve tur içi servisler',
  'Nejmettin Kılınç rehberliğinde 4 umre',
  'Mekke ve Medine’de aşağıda belirtilen ziyaretler',
  'Valiz, sırt çantası ve terlik çantası',
  '5 litre zemzem',
];

export const programs = [
  {
    slug: 'ramazan-umresi',
    title: 'Ramazan Umresi',
    period: 'Ramazan 2027',
    poster: '/ramazan-2027.webp', width: 1122, height: 1402,
    summary: 'Ramazan’ın son 15 günü veya 38 ya da 40 günlük umre programı. Uçuş, vize, iftar ve sahur dahil. Bursa’dan transferle katılabilir veya İstanbul’da havalimanında ekibimizle buluşabilirsiniz.',
    packages: [
      { name: 'Son 15 gün', prices: [1650, 1700, 1750] },
      { name: '38 veya 40 gün', prices: [1800, 1900, 2000] },
    ],
    features: [...included, 'Türk mutfağından açık büfe yemekler, iftar ve sahur'],
    note: 'Fiyatlar kişi başıdır. Uzun programın 38 veya 40 gün sürmesi, uçuş gün ve saatlerine bağlıdır.',
    offer: '',
    questions: [
      ['Ramazan umresi kaç gün sürüyor?', 'Ramazan’ın son 15 gününe katılabilir veya 38 ya da 40 günlük uzun programı seçebilirsiniz. Uzun programın süresi uçuş gün ve saatlerine göre netleşir.'],
      ['İftar ve sahur için ayrıca ücret ödeyecek miyim?', 'Hayır. Ramazan boyunca iftar ve sahur paket ücretine dahildir.'],
    ],
  },
  {
    slug: 'sevval-umresi',
    title: 'Şevval Umresi',
    period: 'Şevval 2027',
    poster: '/sevval-2027.webp', width: 1024, height: 1536,
    summary: '15 gün 14 gece Şevval Umresi. Uçuş, vize, konaklama ve günde 3 öğün yemek dahil. Bursa’dan transferle katılabilir veya İstanbul’da havalimanında ekibimizle buluşabilirsiniz.',
    packages: [{ name: '15 gün • 14 gece', prices: [1400, 1450, 1500] }],
    features: [...included, 'Türk mutfağından günde 3 öğün açık büfe yemek', 'Özel Harem servisi'],
    note: 'Fiyatlar kişi başıdır. Kampanya sonrasında fiyatlar artabilir. Kayıt öncesinde güncel fiyatı ve kontenjanı ofisimizden öğrenin.',
    offer: 'Şevval erken kayıt fiyatları 31 Ocak 2027’ye kadar kayıt yaptıran ilk 30 kişi için geçerlidir.',
    questions: [
      ['Şevval umresinde günde kaç öğün yemek veriliyor?', 'Günde 3 öğün açık büfe Türk yemekleri paket ücretine dahildir.'],
      ['Taif, Cidde ve Ravza ziyaretleri nasıl planlanıyor?', 'Cidde gezisi isteğe bağlı ve ücretlidir. Taif gezisinin ücret durumunu kayıt öncesinde ofisimizden öğrenebilirsiniz. Ravza ziyareti izin ve randevuya bağlıdır.'],
    ],
  },
];

export const commonQuestions = [
  ['Bursa’dan havalimanına ulaşım ücretli mi?', 'Bursa’dan İstanbul Havalimanı veya Sabiha Gökçen Havalimanı’na transfer ve dönüşte Bursa’ya ulaşım paket fiyatına dahildir.'],
  ['Bursa dışından katılabilir miyim?', 'Evet. Bulunduğunuz şehirden İstanbul’daki uçuş havalimanına ulaşım size aittir. Ekibimiz sizi havalimanında karşılar. Paket fiyatına yalnızca Bursa çıkışlı gidiş-dönüş havalimanı transferi dahildir.'],
  ['Kayıt için hangi belgeler gerekiyor?', 'Kılınç Turizm, kayıt için en az 1 yıl geçerliliği olan pasaport istiyor. İlk kayıt için başka bir belge talep edilmiyor.'],
  ['Ödeme nasıl yapılır? Taksit var mı?', 'Elden nakit veya IBAN üzerinden banka transferiyle ödeme yapabilirsiniz. Taksit seçeneği bulunmuyor.'],
  ['Kaydımı ne zamana kadar iptal edebilirim?', 'Uçak biletiniz kesilmeden önce kaydınızı iptal edebilirsiniz. Bilet kesildikten sonra iptal ederseniz uçak bileti bedeli size yansıtılır.'],
  ['Çocuk, bebek ve tek kişilik oda fiyatlarını nasıl öğrenebilirim?', 'Çocukların yaşlarını ve istediğiniz oda tipini WhatsApp üzerinden ileterek grubunuza özel fiyat alabilirsiniz.'],
];

export type Program = typeof programs[number];
export const usd = (price: number) => price.toLocaleString('tr-TR') + ' $';
