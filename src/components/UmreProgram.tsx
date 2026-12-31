import WhatsAppLogo from './WhatsAppLogo';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Phone, Plane, Expand, ChevronRight, Users, MapPin } from 'lucide-react';
import { type Program, usd } from '@/data/umre';
import InquiryForm from './InquiryForm';
import Navbar from './Navbar';
import Footer from './Footer';
import StickyContact from './StickyContact';

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Link href={'/program/' + program.slug}
      className="card group flex items-center gap-4 sm:gap-6 p-3 sm:p-5 border border-slate-100 hover:-translate-y-1">
      <Image src={program.poster} alt={program.title + ' afişi'} width={program.width} height={program.height}
        sizes="(min-width: 768px) 190px, 32vw" className="w-1/3 h-auto rounded-xl shadow-sm" />
      <div className="flex flex-col items-start gap-2 py-2">
        <span className="text-brand-700 bg-brand-50 rounded-full px-3 py-1 text-xs font-bold">{program.offer ? 'Bursa hareketli' : 'İki süre seçeneği'}</span>
        <h3 className="card-title text-xl sm:text-2xl group-hover:text-brand-700">{program.title} 2027</h3>
        {program.packages.map(pkg => (
          <div key={pkg.name} className="text-sm text-slate-600">
            {pkg.name}
            <strong className="block text-brand-700 text-lg">{usd(pkg.prices[0])} ve üzeri</strong>
          </div>
        ))}
        {program.offer && <p className="text-xs text-slate-600">{program.offer}</p>}
        <span className="flex items-center gap-2 text-brand-700 text-sm font-bold mt-1">Programı incele <ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}

export default function UmreProgram({ program }: { program: Program }) {
  const whatsapp = 'https://wa.me/905374332141?text=' + encodeURIComponent(
    'Merhaba, 2027 ' + program.title + ' için müsaitlik ve oda fiyatları hakkında bilgi alabilir miyim?'
  );
  const medinaCover = 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=85&w=2000&auto=format&fit=crop';

  return (
    <>
      <Navbar />
      <main className="bg-slate-50 pb-16">
        <header className="relative isolate overflow-hidden bg-brand-950 text-white">
          {program.slug === 'ramazan-umresi' ? (
            <picture>
              <source media="(max-width: 600px)" srcSet="/umre-cover-mobile.webp" />
              <img src="/umre-cover-wide.webp" alt="" fetchPriority="high" loading="eager"
                className="absolute inset-0 w-full h-full object-cover object-center -z-20" />
            </picture>
          ) : (
            <Image src={medinaCover} alt="" fill preload fetchPriority="high" quality={55}
              sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover object-center -z-20" />
          )}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/95 via-brand-950/75 to-brand-900/30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-950/65 via-transparent to-brand-950/40" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 pb-24 sm:pb-28">
            <nav aria-label="Sayfa yolu" className="flex items-center gap-2 text-sm text-white/90 mb-6">
              <Link href="/" className="hover:underline">Ana Sayfa</Link><ChevronRight size={14} />
              <Link href="/?category=umre#turlar" className="hover:underline">Umre Turları</Link>
            </nav>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              {program.title} <span className="text-sky-200">2027</span>
            </h1>
            <p className="mt-5 max-w-xl text-white/90 leading-relaxed sm:text-lg">{program.summary}</p>
            <div className="mt-6 flex gap-4 flex-wrap text-sm font-semibold">
              <span className="flex items-center gap-2"><MapPin size={17} className="text-sky-200" />Mekke ve Medine</span>
              <a href="#iletisim" className="flex items-center gap-2 hover:underline">Bilgi talep et <ArrowRight size={16} /></a>
            </div>
          </div>
        </header>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 grid lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-9">
            <section className="rounded-3xl bg-white shadow-xl shadow-slate-200/60 p-4 sm:p-8">
              <h2 className="card-title text-2xl sm:text-3xl">Oda seçenekleri ve fiyatlar</h2>
              {program.offer && <p className="mt-4 rounded-xl bg-brand-50 text-brand-800 p-3 text-sm font-semibold">{program.offer}</p>}
              <table className="w-full mt-6 text-left tabular-nums text-sm sm:text-base">
                <thead className="text-brand-800 bg-brand-50">
                  <tr>
                    <th scope="col" className="rounded-l-xl px-2 sm:px-4 py-4">Oda tipi</th>
                    {program.packages.map(pkg => <th key={pkg.name} scope="col" className="last:rounded-r-xl px-2 sm:px-4 py-4 text-right">{pkg.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[4,3,2].map((count,i) => (
                    <tr key={count} className="border-b border-slate-100">
                      <th scope="row" className="px-2 sm:px-4 py-5 font-medium text-slate-600 whitespace-nowrap">
                        <Users size={18} className="hidden sm:inline mr-2 text-brand-600" />{count} kişilik
                      </th>
                      {program.packages.map(pkg => <td key={pkg.name} className="text-right whitespace-nowrap px-2 sm:px-4 text-base sm:text-xl font-extrabold text-brand-700">{usd(pkg.prices[i])}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-sm leading-relaxed text-slate-500">{program.note}</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-green-700 hover:bg-green-800 text-white font-bold text-sm px-4 py-3.5 transition-colors">
                  <WhatsAppLogo size={22} /> WhatsApp’tan yazın
                </a>
                <a href="tel:+905374332141" className="btn-outline justify-center"><Phone size={17} />0537 433 21 41</a>
              </div>
            </section>
            <section className="px-2">
              <h2 className="card-title text-2xl sm:text-3xl">Program detayları</h2>
              <ul className="grid sm:grid-cols-2 gap-4 my-6">
                {program.features.map(item => <li key={item} className="flex gap-3 items-start text-sm leading-6 text-slate-700">
                  <span className="rounded-full bg-brand-100 text-brand-700 p-1 shrink-0"><Check size={16} /></span>{item}</li>)}
              </ul>
              <p className="flex gap-3 items-center border-t border-slate-200 pt-5 text-sm text-slate-600">
                <Plane className="text-brand-700 shrink-0" size={20} /> Uçuş seçenekleri arasında Türk Hava Yolları, Pegasus ve AJet bulunuyor.
              </p>
            </section>
            <div className="[&>div]:scroll-mt-28">
              <InquiryForm programTitle={program.title + ' 2027'} />
            </div>
          </div>
          <aside className="order-first lg:order-none lg:col-span-5 bg-white rounded-3xl shadow-lg p-3 sm:p-4">
            <a className="block group" href={program.poster} target="_blank" rel="noopener noreferrer">
              <Image src={program.poster} alt={program.title + ' programı ve oda fiyatları'} width={program.width} height={program.height}
                className="w-full h-auto rounded-2xl" sizes="(min-width: 1280px) 458px, (min-width: 1024px) 38vw, calc(100vw - 56px)" />
              <span className="flex items-center justify-center gap-2 text-sm font-bold text-brand-700 pt-4 pb-1 group-hover:underline">
                <Expand size={16} /> Afişi tam boy aç
              </span>
            </a>
          </aside>
        </div>
      </main>
      <Footer />
      <StickyContact href={whatsapp} />
    </>
  );
}
