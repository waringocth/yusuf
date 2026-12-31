export const programs = [
  {
    slug: 'ramazan-umresi',
    title: 'Ramazan Umresi',
    period: 'Ramazan 2027',
    poster: '/ramazan.webp', width: 1122, height: 1402,
    summary: 'Ramazan’ın son 15 gününü kutsal topraklarda geçirin veya 38 ya da 40 günlük programı seçin.',
    packages: [
      { name: 'Son 15 gün', prices: [1650, 1700, 1750] },
      { name: '38 veya 40 gün', prices: [1800, 1900, 2000] },
    ],
    features: ['Umre vizesi', '4 yıldızlı konaklama', 'Uzman rehber', 'Özel ekstra geziler'],
    note: 'Uçuş tarihleri ve ekstra gezilerin ücretleri için bilgi alabilirsiniz.',
    offer: '',
  },
  {
    slug: 'sevval-umresi',
    title: 'Şevval Umresi',
    period: 'Şevval 2027',
    poster: '/sevval.webp', width: 1024, height: 1536,
    summary: 'Bursa hareketli 15 gün 14 gecelik programda Mekke ve Medine’yi ziyaret edin. Programda 4 umre, Taif ve Cidde gezileri yer alıyor.',
    packages: [{ name: '15 gün • 14 gece', prices: [1400, 1450, 1500] }],
    features: [
      '4 umre', '4 yıldız standardında oteller', 'Türk mutfağı', 'Özel Harem servisi',
      'Mekke’de Harem’e 2 km mesafede konaklama', 'Medine’de Mescid-i Nebevî’ye yürüme mesafesinde konaklama',
      'Taif ve Cidde gezileri', 'İzin ve randevuya bağlı Ravza ziyareti',
      'Valiz, sırt çantası, terlik çantası, eşarp ve 5 litre zemzem',
    ],
    note: 'Fiyatlar kişi başıdır. Erken kayıt için kalan kontenjanı ve son başvuru tarihini ofisimizden öğrenebilirsiniz.',
    offer: 'Erken kayıt fiyatları ilk 30 kişiye özel ve 1 ay boyunca geçerlidir.',
  },
];

export type Program = typeof programs[number];
export const usd = (price: number) => price.toLocaleString('tr-TR') + ' $';
