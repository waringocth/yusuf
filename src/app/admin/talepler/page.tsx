import { redirect } from 'next/navigation';
import { crmUser } from '@/lib/adminSession';
import { listLeads } from '@/app/actions/crm';
import Crm from './Crm';

export const dynamic='force-dynamic';
export const metadata={title:'Müşteri takibi',robots:{index:false,follow:false}};
export default async function Page(){
  const me=await crmUser(); if(!me) redirect('/admin/login');
  return <Crm me={me} initial={await listLeads()} />;
}
