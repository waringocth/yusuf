import { Guide, Memories } from './UmreMemories';
import { phone, telephone, whatsappUrl } from '@/data/contact';
import WhatsAppLogo from './WhatsAppLogo';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Phone, Plane, Expand, ChevronRight, Users, MapPin, ShieldCheck } from 'lucide-react';
import { commonQuestions, type Program, usd } from '@/data/umre';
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
        <span className="text-brand-700 bg-brand-50 rounded-full px-3 py-1 text-xs font-bold">Bursa hareketli</span>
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
  const whatsapp = whatsappUrl + '?text=' + encodeURIComponent(
    'Merhaba, 2027 ' + program.title + ' için müsaitlik ve oda fiyatları hakkında bilgi alabilir miyim?'
  );
  const medinaCover = 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=85&w=2000&auto=format&fit=crop';

  return (
    <>
      <Navbar contactLabel="Bilgi Al" />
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-20 sm:pb-28">
            <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2">
              <nav aria-label="Sayfa yolu" className="flex items-center gap-2 text-sm text-white/90">
                <Link href="/" className="hover:underline">Ana Sayfa</Link><ChevronRight size={14} />
                <Link href="/?category=umre#turlar" className="hover:underline">Umre Turları</Link>
              </nav>
              <a href="https://online.tursab.org.tr/publicpages/embedded/agencysearch/"
                target="_blank" rel="noopener noreferrer" title="TÜRSAB acente sorgulama"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200/40 bg-brand-950/70 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-200">
                <ShieldCheck size={17} className="text-emerald-300" aria-hidden="true" />
                TÜRSAB Onaylı Acente
                <span className="border-l border-white/30 pl-2 text-emerald-100">Üye No: 18086</span>
              </a>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              {program.title} <span className="text-sky-200">2027</span>
            </h1>
            <p className="mt-3 max-w-xl text-white/90 leading-relaxed sm:text-lg">{program.summary}</p>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {program.packages.map(pkg => (
                <a key={pkg.name} href="#fiyatlar" className="border-l-2 border-sky-300 pl-3 hover:underline">
                  <span className="block text-xs font-semibold text-sky-100">{pkg.name}</span>
                  <strong className="text-2xl tracking-tight">{usd(pkg.prices[0])}</strong>
                </a>
              ))}
            </div>
            <p className="mt-2 text-sm text-white/95">
              {program.offer ? '4 kişilik odada kişi başı erken kayıt fiyatı. 31 Ocak 2027’ye kadar ilk 30 kişiye özel.' : '4 kişilik odada kişi başı başlangıç fiyatları.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-semibold">
              <a href="#fiyatlar" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-brand-900">Oda fiyatları <ArrowRight size={16} /></a>
              <a href={telephone} className="inline-flex items-center gap-2 rounded-full border border-white/60 px-4 py-3 hover:bg-white/10"><Phone size={16} />Hemen ara</a>
              <a href="#iletisim" className="hidden sm:inline-flex px-2 py-3 hover:underline">Bilgi talep et</a>
            </div>
          </div>
        </header>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 grid lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-9">
            <section id="fiyatlar" className="scroll-mt-24 rounded-3xl bg-white shadow-xl shadow-slate-200/60 p-4 sm:p-8">
              <h2 className="card-title text-2xl sm:text-3xl">Oda seçenekleri ve fiyatlar</h2>
              <p className="mt-2 text-sm text-slate-600">Program başına kontenjan 55 kişidir.</p>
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
                <a href={telephone} className="btn-outline justify-center"><Phone size={17} />{phone}</a>
              </div>
            </section>
            <Guide contact={whatsapp} />
            <section className="px-1">
              <h2 className="card-title text-2xl sm:text-3xl">Ulaşım ve konaklama</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white border border-slate-200 p-5">
                  <h3 className="flex items-center gap-2 font-bold text-brand-800"><Plane size={19} /> İstanbul’dan uçuş</h3>
                  <p className="mt-3 text-sm leading-6"><strong>Bursa’dan katılanlar için</strong> İstanbul Havalimanı veya Sabiha Gökçen Havalimanı’na gidiş-dönüş transferi fiyata dahildir.</p>
                  <p className="mt-3 text-sm leading-6"><strong>Diğer şehirlerden katılanlar</strong> havalimanına kendi imkânlarıyla gelir. Ekibimiz sizi uçuşun yapılacağı havalimanında karşılar.</p>
                  <p className="mt-2 text-sm leading-6">Uçuş seçenekleri Türk Hava Yolları, AJet ve Pegasus.</p>
                  <p className="mt-2 text-sm font-semibold text-slate-700">Gidiş ve dönüş tarihleri henüz kesinleşmedi.</p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-5">
                  <h3 className="flex items-center gap-2 font-bold text-brand-800"><MapPin size={19} /> Mekke ve Medine</h3>
                  <p className="mt-3 text-sm leading-6">Her programda <strong>3 gün Medine’de</strong>, kalan günlerde Mekke’de konaklayacaksınız.</p>
                  <p className="mt-3 text-sm leading-6">
                    <strong>Mekke</strong> · {program.slug === 'ramazan-umresi'
                      ? <>Kuzey Aziziye’deki <strong>Wahat Alriffa Hotel</strong>, Mescid-i Haram’a <strong>2 km</strong> uzaklıktadır. Servis hizmeti pakete dahildir.</>
                      : 'Harem’e yaklaşık 2 km mesafede konaklama.'}
                  </p>
                  <p className="mt-2 text-sm leading-6"><strong>Medine</strong> · Merkeziye Bölgesi’nde, Mescid-i Nebevî’ye yürüme mesafesinde konaklama.</p>
                  <p className="mt-2 text-sm leading-6">Ekonomik pakette otel seçenekleri 3 veya 4 yıldızlıdır. {program.slug === 'ramazan-umresi' ? 'Medine’deki otelin adını ve otellerin yıldız bilgilerini kayıt öncesinde sorabilirsiniz.' : 'Otel adını ve yıldızını kayıt öncesinde sorabilirsiniz.'}</p>
                </div>
              </div>
            </section>
            <section className="px-1">
              <h2 className="card-title text-2xl sm:text-3xl">Umre fiyatına neler dahil?</h2>
              <ul className="grid sm:grid-cols-2 gap-4 my-6">
                {program.features.map(item => <li key={item} className="flex gap-3 items-start text-sm leading-6 text-slate-700">
                  <span className="rounded-full bg-brand-100 text-brand-700 p-1 shrink-0"><Check size={16} /></span>{item}</li>)}
              </ul>
            </section>
            <section className="px-1">
              <h2 className="card-title text-2xl sm:text-3xl">Fiyata dahil ziyaretler</h2>
              <dl className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
                <div className="py-4 sm:grid sm:grid-cols-[7rem_1fr]">
                  <dt className="font-bold text-brand-800">Mekke</dt>
                  <dd className="mt-1 text-sm leading-6 sm:mt-0">Arafat, Mina, Müzdelife, Nur Dağı (Hira), Cin Mescidi ve Cennetü’l-Muallâ.</dd>
                </div>
                <div className="py-4 sm:grid sm:grid-cols-[7rem_1fr]">
                  <dt className="font-bold text-brand-800">Medine</dt>
                  <dd className="mt-1 text-sm leading-6 sm:mt-0">Uhud, Kubâ Mescidi, Kıbleteyn Mescidi, Sabbah Mescidi, Hz. Ebubekir Mescidi, Gamame Mescidi, Hz. Ali Mescidi ve Hz. Ömer Mescidi.</dd>
                </div>
              </dl>
              <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
                <strong>Cidde gezisi isteğe bağlıdır ve ayrıca ücretlendirilir.</strong> Program dışındaki ekstra geziler paket fiyatına dahil değildir.
                {program.slug === 'sevval-umresi' && ' Taif gezisinin ücret durumunu ofisimizden öğrenebilirsiniz.'}
              </p>
            </section>
            <Memories />
            <section id="sss" className="scroll-mt-24 px-1">
              <h2 className="card-title text-2xl sm:text-3xl">Sıkça sorulan sorular</h2>
              <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
                {[...program.questions, ...commonQuestions].map(([question, answer]) => (
                  <details key={question} className="group">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-sm font-bold text-slate-800 sm:text-base">
                      {question}<ChevronRight size={18} className="shrink-0 text-brand-700 transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="pb-5 text-sm leading-6 text-slate-600">{answer}</p>
                  </details>
                ))}
              </div>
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
            <p className="px-2 pt-3 pb-1 text-center text-xs leading-5 text-slate-600">Afişte 4 yıldızlı otel belirtiliyor. Ekonomik pakette 3 yıldızlı otel seçeneği de bulunuyor.</p>
          </aside>
        </div>
      </main>
      <Footer faqHref="#sss" />
      <StickyContact href={whatsapp} />
    </>
  );
}
