import UmreProgram from '@/components/UmreProgram';
import { programs } from '@/data/umre';

const program = programs.find(p => p.slug === 'ramazan-umresi')!;
const title = program.title + ' 2027 | Program ve Oda Fiyatları';

export const revalidate = 3600;

export const metadata = {
  title,
  description: program.summary,
  openGraph: {
    title, description: program.summary,
    images: ['https://www.kilincturizm.com' + program.poster],
  },
};

export default function Page() {
  return <UmreProgram program={program} />;
}
