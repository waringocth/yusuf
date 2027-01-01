'use client';

import { useState, useEffect } from 'react';
import { programs } from '@/data/umre';
import Image from 'next/image';
import type { Variants } from 'framer-motion';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, MapPin, Calendar, Users, ArrowRight, ShieldCheck, Star, Award } from 'lucide-react';

import { useRouter } from 'next/navigation';

const destinations = [
  'Mekke & Medine (Umre)',
  'Mekke & Medine (Hac)',
  'İstanbul & Çevresi',
  'Kapadokya',
  'Balkanlar',
  'Endülüs & İspanya',
  'Fas Kültür Turu',
  'Ortadoğu Turu',
];

const destinationMap: Record<string, string> = {
  'Mekke & Medine (Umre)': 'umre',
  'Mekke & Medine (Hac)': 'hac',
  'İstanbul & Çevresi': 'yurtici',
  'Kapadokya': 'yurtici',
  'Balkanlar': 'balkan',
  'Endülüs & İspanya': 'yurtdisi',
  'Fas Kültür Turu': 'kultur',
  'Ortadoğu Turu': 'yurtdisi',
};

const months = [...programs.map(p => p.period), ...Array.from({ length: 12 }, (_, i) =>
  new Date(2027, i, 1).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })
)];

const trustBadges = [
  { icon: ShieldCheck, label: 'TÜRSAB Onaylı · 18086', color: 'text-emerald-600' },
  { icon: Star, label: '4.9/5 Müşteri Memnuniyeti', color: 'text-amber-500' },
  { icon: Award, label: '33 Yıllık Deneyim', color: 'text-blue-600' },
];

const heroImages = [
  'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=85&w=2000&auto=format&fit=crop',
  '/kabe.png'
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Hero() {
  const router = useRouter();
  const [destination, setDestination] = useState('');
  const [month, setMonth] = useState('');
  const [persons, setPersons] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000); // Change image every 6 seconds
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e: React.MouseEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (destination && destinationMap[destination]) {
      params.set('category', destinationMap[destination]);
    }
    if (month) {
      params.set('date', month);
    }
    if (persons) {
      params.set('pax', persons);
    }

    const queryString = params.toString();
    const url = queryString ? `/?${queryString}#turlar` : '/#turlar';
    router.push(url);
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-end pb-32 sm:pb-24 overflow-visible">
      {/* Background Images with Crossfade */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={heroImages[currentImageIndex]}
              alt="Kılınç Turizm Hero"
              fill
              className="object-cover object-center"
              priority
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-brand-900/60 to-brand-950/80 z-10" />
        {/* Subtle texture */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/40 via-transparent to-transparent z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 sm:pt-0">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-6"
          >
            2027 Ramazan ve{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-200">
              Şevval Umresi
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-white/80 text-lg sm:text-xl leading-relaxed max-w-2xl mb-10"
          >
            Ramazan ve Şevval umresi fiyatlarını karşılaştırın. Sadece Bursa çıkışlı havalimanı transferi fiyata dahildir. Diğer şehirlerden gelen misafirlerimizi İstanbul’da havalimanında karşılıyoruz.
          </motion.p>

          {/* Trust badges row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-row flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 mb-8"
          >
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
                <badge.icon className={`w-3 h-3 sm:w-4 sm:h-4 ${badge.color}`} />
                <span className="text-white/90 text-[10px] sm:text-sm font-medium whitespace-nowrap">{badge.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Search Module */}
          <motion.div
            variants={itemVariants}
            className="bg-white opacity-100 rounded-2xl shadow-2xl p-1.5 sm:p-2 grid grid-cols-2 sm:flex sm:flex-row gap-1.5 sm:gap-0 max-w-3xl sm:max-w-4xl relative z-30 mt-6 sm:mt-0"
          >
            {/* Destination */}
            <div className="flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group border border-slate-50 sm:border-none sm:flex-1">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-brand-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-0.5">Destinasyon</p>
                <div className="relative">
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full text-xs sm:text-sm font-medium text-slate-700 bg-transparent appearance-none outline-none cursor-pointer pr-4"
                  >
                    <option value="">Seçin...</option>
                    {destinations.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="hidden sm:block w-px bg-slate-100 self-stretch my-3" />

            {/* Month */}
            <div className="flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-slate-50 sm:border-none sm:flex-1">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-brand-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-0.5">Tarih</p>
                <div className="relative">
                  <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full text-xs sm:text-sm font-medium text-slate-700 bg-transparent appearance-none outline-none cursor-pointer pr-4"
                  >
                    <option value="">Ay veya dönem</option>
                    {months.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="hidden sm:block w-px bg-slate-100 self-stretch my-3" />

            {/* Persons */}
            <div className="flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer col-span-1 border border-slate-50 sm:border-none sm:w-40">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-brand-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-0.5">Kişi</p>
                <div className="relative">
                  <select
                    value={persons}
                    onChange={(e) => setPersons(e.target.value)}
                    className="w-full text-xs sm:text-sm font-medium text-slate-700 bg-transparent appearance-none outline-none cursor-pointer pr-4"
                  >
                    <option value="">...</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Search button */}
            <motion.button
              onClick={handleSearch}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="col-span-1 flex items-center justify-center gap-2 px-4 py-2 sm:px-8 sm:py-4 rounded-xl bg-brand-700 text-white font-bold text-xs sm:text-sm hover:bg-brand-800 transition-colors shadow-lg cursor-pointer sm:ml-2"
            >
              <Search className="w-4 h-4" />
              <span>Ara</span>
            </motion.button>
          </motion.div>

          {/* Quick links */}
          <motion.div variants={itemVariants} className="mt-6 flex flex-wrap gap-3">
            {programs.map(p => (
              <a key={p.slug} href={'/program/' + p.slug} className="inline-flex items-center gap-2 font-semibold text-amber-200 hover:underline">
                <ArrowRight size={16} />{p.title}
              </a>
            ))}
            {['Umre Turları', 'Hac Programı', 'Balkan Turları', 'Kültür Turları'].map((tag) => (
              <a
                key={tag}
                href="#turlar"
                className="flex items-center gap-1.5 text-white/75 text-sm hover:text-white transition-colors group"
              >
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                {tag}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">Keşfet</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
