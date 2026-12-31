import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { type Program, usd } from '@/data/umre';
import InquiryForm from './InquiryForm';

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Link href={'/program/' + program.slug}
      className="group flex rounded-3xl overflow-hidden bg-slate-950 text-white shadow-md hover:shadow-xl transition-shadow">
      {program.poster && (
        <div className="relative w-[35%] shrink-0 bg-slate-100">
          <Image src={program.poster} alt={program.title + ' afişi'} fill sizes="(min-width: 768px) 210px, 35vw" className="object-contain" />
        </div>
      )}
      <div className="flex flex-col p-4 sm:p-7 gap-3">
        <span className="text-amber-200 text-xs font-bold tracking-wider">{program.offer ? '2027 • BURSA HAREKETLİ' : '2027 • İKİ PROGRAM'}</span>
        <h3 className="font-display text-2xl font-bold text-white">{program.title}</h3>
        {program.packages.map(pkg => (
          <div key={pkg.name} className="text-sm text-slate-200">
            {pkg.name}
            <strong className="block text-white text-lg">{usd(pkg.prices[0])} ve üzeri</strong>
          </div>
        ))}
        {program.offer && <p className="text-sm text-slate-200">{program.offer}</p>}
        <span className="mt-auto flex items-center gap-2 text-sky-200 text-sm font-semibold">Oda fiyatlarını gör <ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}

export default function UmreProgram({ program }: { program: Program }) {
  return (
    <main className="min-h-screen bg-slate-50 pb-16 text-slate-800">
      <header className="bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-5 py-9">
          <Link href="/#turlar" className="inline-flex gap-2 items-center text-sky-200"><ArrowLeft size={16} /> Kılınç Turizm • Tüm turlar</Link>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mt-8">{program.title} 2027</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">{program.summary}</p>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-4 mt-8 grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <section className="bg-white rounded-3xl p-5 sm:p-7 shadow-sm border border-slate-200">
            <h2 className="font-display text-2xl font-bold">Oda seçenekleri ve fiyatlar</h2>
            {program.offer && <p className="mt-4 rounded-xl bg-amber-50 p-3 font-semibold text-amber-900">{program.offer}</p>}
            {program.packages.map(pkg => (
              <table key={pkg.name} className="w-full mt-5 text-left tabular-nums">
                <caption className="text-left font-bold text-brand-700 bg-brand-50 rounded-lg p-3">{pkg.name}</caption>
                <tbody>{pkg.prices.map((price,i) => (
                  <tr key={price} className="border-b border-slate-100">
                    <th scope="row" className="p-3 font-medium">{4-i} kişilik oda</th>
                    <td className="p-3 text-right text-lg font-bold">{usd(price)}</td>
                  </tr>
                ))}</tbody>
              </table>
            ))}
            <p className="mt-4 text-sm text-slate-600">{program.note}</p>
            <div className="mt-5 flex flex-wrap gap-4 items-center">
              <a href="#iletisim" className="btn-primary">Bilgi Talep Et</a>
              <a href="tel:+905374332141" className="flex items-center gap-2 font-semibold"><Phone size={17} />0537 433 21 41</a>
            </div>
          </section>
          <section className="px-2">
            <h2 className="font-display text-2xl font-bold">Program detayları</h2>
            <ul className="space-y-2 my-4">
              {program.features.map(item => <li key={item} className="flex gap-2"><Check className="shrink-0 text-teal-700 mt-1" size={17} />{item}</li>)}
            </ul>
            <p>Uçuş seçenekleri arasında Türk Hava Yolları, Pegasus ve AJet bulunuyor.</p>
          </section>
        </div>
        <div className="space-y-6">
          {program.poster && (
            <a className="block text-center font-semibold text-brand-700" href={program.poster} target="_blank" rel="noopener noreferrer">
              <Image src={program.poster} alt={program.title + ' programı ve oda fiyatları'} width={program.width} height={program.height} className="w-full h-auto mb-2 rounded-2xl" unoptimized />
              Afişi tam boy aç
            </a>
          )}
          <InquiryForm programTitle={program.title + ' 2027'} />
        </div>
      </div>
    </main>
  );
}
