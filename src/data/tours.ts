export interface Tour {
  id: number;
  slug: string;
  title: string;
  category: 'umre' | 'hac' | 'yurtici' | 'yurtdisi' | 'balkan' | 'kultur';
  categoryLabel?: string;
  duration: string;
  price: string;
  currency: string;
  date: string;
  seats: number;
  rating: number;
  reviewCount?: number;
  image: string;
  badge?: string;
  highlights: string[];
  description: string;
  itinerary: { day: number; title: string; description: string }[];
  included: string[];
  excluded: string[];
  hotels: { name: string; location: string; distance: string; rating: number }[];
  importantNotes: string[];
}

const dummyItinerary = [
  { day: 1, title: 'Cidde Varış ve Mekke\'ye Geçiş', description: 'Havalimanında karşılama sonrası özel araçlarla Mekke otelimize geçiş. İhram ve ilk umre ziyareti.' },
  { day: 2, title: 'Mekke Serbest Zaman', description: 'Otelde kahvaltı ve ibadet için serbest zaman. Akşam otelde bilgilendirme toplantısı.' },
  { day: 3, title: 'Mekke Ziyaretleri', description: 'Arafat, Müzdelife, Mina, Sevr ve Nur Dağları dışarıdan ziyaret. Panoramik şehir turu.' },
  { day: 4, title: 'Medine\'ye Geçiş', description: 'Sabah kahvaltısının ardından lüks otobüslerimizle Medine\'ye hareket. Otele yerleşme ve Mescid-i Nebevi\'yi selamlama.' },
  { day: 5, title: 'Medine Ziyaretleri', description: 'Uhud Şehitliği, Quba Mescidi, Kıbleteyn Mescidi ve Hendek Savaşı alanının gezilmesi.' },
  { day: 6, title: 'Dönüş Yolculuğu', description: 'Serbest zamanın ardından havalimanına transfer ve dönüş yolculuğu.' }
];


export const tours: Tour[] = [
  {
    id: 101,
    slug: 'eylul-kasim-15-gunluk-umre',
    title: '15 Günlük Umre Programı',
    category: 'umre',
    categoryLabel: 'Umre',
    duration: '14 Gece / 15 Gün',
    price: '1.350',
    currency: '$',
    date: 'Eylül • Ekim • Kasım 2026',
    seats: 20,
    rating: 5.0,
    reviewCount: 0,
    image: '/program1.jpeg',
    badge: 'Grup Kayıtları Açık',
    highlights: ['4 Yıldızlı Oteller', 'Açık Büfe Türk Mutfağı', 'Otele Özel Servis', 'Deneyimli Rehberlik', 'Sınırlı Kontenjan'],
    description: '4 kişilik odada 1.350$ fiyatıyla Eylül, Ekim ve Kasım aylarına özel 15 günlük umre programı. 4 yıldızlı otellerde konaklama, açık büfe Türk mutfağı ve deneyimli rehberlik hizmeti dahil. Kutsal yolculukta 5 umre, Hudeybiye, Cürane, Tenim, Medine\'den gelirken Taif ziyaretleri, Cidde / Kızıl Deniz, Arafat – Mina – Müzdelife, Sevr – Nur Dağı, Cin Mescidi, Cennetü\'l-Mualla, Sübyan Mezarlığı, Peygamber Efendimizin Mahallesi, Ebu Kuveys Dağı.',
    itinerary: dummyItinerary,
    included: ['4 Yıldızlı Otel Konaklaması', 'Açık Büfe Türk Mutfağı', 'Otele Özel Servis', 'Deneyimli Rehberlik', 'Vize ve Diyanet Kartı İşlemleri', 'Seyahat Sağlık Sigortası'],
    excluded: ['Kişisel Harcamalar', 'Yurtdışı Çıkış Harcı', 'Ekstra Bagaj Ücretleri'],
    hotels: [
      { name: '4 Yıldızlı Mekke Oteli', location: 'Mekke', distance: 'Servis ile ulaşım', rating: 4 },
      { name: '4 Yıldızlı Medine Oteli', location: 'Medine', distance: 'Merkezi konum', rating: 4 },
    ],
    importantNotes: ['Sınırlı kontenjan mevcuttur, erken kayıt yaptırmanız önerilir.', 'Program 15g/14g olarak düzenlenmiştir.', 'Pasaportunuzun en az 1 yıl geçerlilik süresi olmalıdır.'],
  },
  {
    id: 102,
    slug: 'eylul-kasim-20-gunluk-umre',
    title: '20 Günlük Umre Programı',
    category: 'umre',
    categoryLabel: 'Umre',
    duration: '19 Gece / 20 Gün',
    price: '1.400',
    currency: '$',
    date: 'Eylül • Ekim • Kasım 2026',
    seats: 15,
    rating: 5.0,
    reviewCount: 0,
    image: '/program1.jpeg',
    badge: 'Grup Kayıtları Açık',
    highlights: ['4 Yıldızlı Oteller', 'Açık Büfe Türk Mutfağı', 'Otele Özel Servis', 'Deneyimli Rehberlik', 'Sınırlı Kontenjan'],
    description: '4 kişilik odada 1.400$ fiyatıyla Eylül, Ekim ve Kasım aylarına özel 20 günlük umre programı. Daha kapsamlı bir kutsal yolculuk için ideal seçim. 4 yıldızlı otellerde konaklama, açık büfe Türk mutfağı ve deneyimli rehberlik hizmeti dahil.',
    itinerary: dummyItinerary,
    included: ['4 Yıldızlı Otel Konaklaması', 'Açık Büfe Türk Mutfağı', 'Otele Özel Servis', 'Deneyimli Rehberlik', 'Vize ve Diyanet Kartı İşlemleri', 'Seyahat Sağlık Sigortası'],
    excluded: ['Kişisel Harcamalar', 'Yurtdışı Çıkış Harcı', 'Ekstra Bagaj Ücretleri'],
    hotels: [
      { name: '4 Yıldızlı Mekke Oteli', location: 'Mekke', distance: 'Servis ile ulaşım', rating: 4 },
      { name: '4 Yıldızlı Medine Oteli', location: 'Medine', distance: 'Merkezi konum', rating: 4 },
    ],
    importantNotes: ['Sınırlı kontenjan mevcuttur, erken kayıt yaptırmanız önerilir.', 'Program 20g/19g olarak düzenlenmiştir.', 'Pasaportunuzun en az 1 yıl geçerlilik süresi olmalıdır.'],
  },
  {
    id: 103,
    slug: 'agustos-15-gunluk-umre',
    title: 'Ağustos 15 Günlük Umre Programı',
    category: 'umre',
    categoryLabel: 'Umre',
    duration: '14 Gece / 15 Gün',
    price: '1.350',
    currency: '$',
    date: 'Ağustos 1–5, 2026',
    seats: 18,
    rating: 5.0,
    reviewCount: 0,
    image: '/program2.jpeg',
    badge: 'Sınırlı Kontenjan',
    highlights: ['Açık Büfe Zengin Menü', 'Merkezi Konum Oteller', 'Özel Servis Hizmeti', 'Deneyimli Kadro', 'Dolu Dolu Umre Programı'],
    description: 'Ağustos 1-5 tarihleri arasında kalkışlı 15 günlük umre programı. Hocamız Nejmettin Kılınç\'ın rehberliğinde maneviyat dolu bir yolculuk. Mekke\'de El-Ayam Elite (★★★★, Kabe\'ye 2km otobüsle 5-7 dakika), Medine\'de yürüme mesafesinde merkezi otellerde konaklama. Turkish Airlines, Pegasus ve Saudia ile uçuş seçenekleri. 2 kişilik odada 1.450$, 3 kişilik odada 1.400$, 4 kişilik odada 1.350$.',
    itinerary: dummyItinerary,
    included: ['Açık Büfe Lezzetli Yemekler', 'Özel Servis Hizmeti', 'Deneyimli ve Bilgili Rehber Kadrosu', 'Manevi Rehberlik – İbadet ve Ziyaretlerde Manevi Destek', 'Konforlu Uçuş (THY / Pegasus / Saudia)', 'Her Şey Dahil – Ulaşım, Konaklama, Yemek ve Rehberlik'],
    excluded: ['Kişisel Harcamalar', 'Yurtdışı Çıkış Harcı', 'Ekstra Bagaj Ücretleri'],
    hotels: [
      { name: 'El-Ayam Elite', location: 'Mekke', distance: '2km – Otobüsle 5-7 Dakika', rating: 4 },
      { name: 'Merkeziye Oteller (Yürüme Mesafesi)', location: 'Medine', distance: 'Yürüme Mesafesi', rating: 4 },
    ],
    importantNotes: ['Sınırlı kontenjan mevcuttur, hemen yerinizi ayırtın.', '2 kişilik odada 1.450$, 3 kişilik odada 1.400$, 4 kişilik odada 1.350$ fiyat uygulanmaktadır.', 'Pasaportunuzun en az 1 yıl geçerlilik süresi olmalıdır.'],
  },
];

export const tourCategories = [
  {
    id: 'umre',
    label: 'Umre Turları',
    count: 8,
    fromPrice: '$1.375\'ten başlayan',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=700&auto=format&fit=crop',
    description: 'Kutsal topraklarda huzurlu bir yolculuk',
  },
  {
    id: 'hac',
    label: 'Hac Programları',
    count: 4,
    fromPrice: 'Fiyat bilgisi için arayın',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=700&auto=format&fit=crop',
    description: '2026 hac kontenjanları için kayıt alıyoruz',
  },
  {
    id: 'yurtici',
    label: 'Yurtiçi Turları',
    count: 12,
    fromPrice: '₺6.500\'den başlayan',
    image: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=700&auto=format&fit=crop',
    description: 'Anadolu\'nun eşsiz güzelliklerini keşfedin',
  },
  {
    id: 'yurtdisi',
    label: 'Yurtdışı Turları',
    count: 22,
    fromPrice: '$1.200\'den başlayan',
    image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=700&auto=format&fit=crop',
    description: '26 ülkede profesyonel rehberlik hizmeti',
  },
  {
    id: 'balkan',
    label: 'Balkan Turları',
    count: 6,
    fromPrice: '€1.090\'dan başlayan',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=700&auto=format&fit=crop',
    description: 'İslam mirasının izlerinde Balkanlar',
  },
  {
    id: 'kultur',
    label: 'Kültür Turları',
    count: 15,
    fromPrice: '₺4.990\'dan başlayan',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=700&auto=format&fit=crop',
    description: 'Tarihi ve kültürel değerleri birlikte keşfedelim',
  },
];
