const included = [
  'Gidiş-dönüş uçak bileti',
  'Umre vizesi ve vize kapsamındaki sigorta',
  'Mekke ve Medine’de konaklama',
  'Gidiş-dönüş transferleri ve servisler',
  'Nejmettin Kılınç rehberliğinde 4 umre',
  'Program kapsamındaki geziler',
  'Valiz, sırt çantası ve terlik çantası',
  '5 litre zemzem',
];

export const programs = [
  {
    slug: 'ramazan-umresi',
    title: 'Ramazan Umresi',
    period: 'Ramazan 2027',
    poster: '/ramazan.webp', width: 1122, height: 1402,
    summary: 'Ramazan’ın son 15 günü veya 38 ya da 40 günlük umre programı. İstanbul’dan uçuş, vize, iftar ve sahur fiyata dahil.',
    packages: [
      { name: 'Son 15 gün', prices: [1650, 1700, 1750] },
      { name: '38 veya 40 gün', prices: [1800, 1900, 2000] },
    ],
    features: [...included, 'Türk mutfağından açık büfe yemekler, iftar ve sahur'],
    note: 'Fiyatlar kişi başıdır. Uzun programın süresini ve uçuş tarihlerini kayıt öncesinde ofisimizden teyit edin.',
    offer: '',
    questions: [
      ['Ramazan umresi kaç gün sürüyor?', 'Ramazan’ın son 15 gününe katılabilir veya 38 ya da 40 günlük uzun programı seçebilirsiniz. Gidiş ve dönüş tarihleri henüz kesinleşmedi.'],
      ['İftar ve sahur için ayrıca ücret ödeyecek miyim?', 'Hayır. Ramazan boyunca iftar ve sahur paket ücretine dahildir.'],
    ],
  },
  {
    slug: 'sevval-umresi',
    title: 'Şevval Umresi',
    period: 'Şevval 2027',
    poster: '/sevval.webp', width: 1024, height: 1536,
    summary: 'Bursa hareketli Şevval Umresi, 15 gün 14 gece sürüyor. İstanbul’dan uçuş, vize, konaklama ve 4 umre programa dahil.',
    packages: [{ name: '15 gün • 14 gece', prices: [1400, 1450, 1500] }],
    features: [...included, 'Türk mutfağından açık büfe yemekler', 'Özel Harem servisi'],
    note: 'Fiyatlar kişi başıdır. Kampanya sonrasında fiyatlar artabilir. Kayıt öncesinde güncel fiyatı ve kontenjanı ofisimizden öğrenin.',
    offer: 'Afişteki erken kayıt teklifi ilk 30 kişiyle ve bir ayla sınırlıdır.',
    questions: [
      ['Bursa hareketli turda uçuş nereden yapılıyor?', 'Uçuş İstanbul’dan yapılacak. Bursa’daki buluşma noktası ve havalimanına ulaşımın paket kapsamı için ofisimizden bilgi alabilirsiniz.'],
      ['Taif, Cidde ve Ravza ziyaretleri nasıl planlanıyor?', 'Programda Taif ve Cidde gezileri yer alıyor. Bu gezilerin ücret durumunu kayıt öncesinde sorabilirsiniz. Ravza ziyareti izin ve randevuya bağlıdır.'],
    ],
  },
];

export const commonQuestions = [
  ['Pasaportum ne kadar süre geçerli olmalı?', 'Kılınç Turizm, kayıt için en az 1 yıl geçerliliği olan bir pasaport istiyor.'],
  ['Ödeme nasıl yapılır? Taksit var mı?', 'Elden nakit veya IBAN üzerinden banka transferiyle ödeme yapabilirsiniz. Taksit seçeneği bulunmuyor.'],
  ['Kaydımı ne zamana kadar iptal edebilirim?', 'Uçak biletiniz kesilmeden önce kaydınızı iptal edebilirsiniz. Bilet kesildikten sonraki iptal ve iade koşullarını ödeme öncesinde ofisimizden öğrenin.'],
  ['Çocuk, bebek ve tek kişilik oda fiyatlarını nasıl öğrenebilirim?', 'Çocukların yaşlarını ve istediğiniz oda tipini WhatsApp üzerinden ileterek grubunuza özel fiyat alabilirsiniz.'],
];

export type Program = typeof programs[number];
export const usd = (price: number) => price.toLocaleString('tr-TR') + ' $';
