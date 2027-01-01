import { redirect } from 'next/navigation';
import { currentAdmin } from '@/lib/adminSession';
import { listLeads } from '@/app/actions/crm';
import Crm from './Crm';

export const dynamic='force-dynamic';
export const metadata={title:'Müşteri takibi',robots:{index:false,follow:false}};
export default async function Page(){
  if(!await currentAdmin()) redirect('/admin/login');
  return <Crm initial={await listLeads()} />;
}
