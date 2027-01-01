'use client';

import {useEffect} from 'react';
import { usePathname } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
export default function AdminLayout({children}:{children:React.ReactNode}) {
  useEffect(()=>{
    if('serviceWorker' in navigator)void navigator.serviceWorker.register('/crm-worker.js',{scope:'/admin/'}).catch(()=>{});
    const back=(e:PageTransitionEvent)=>{if(e.persisted)location.reload()};
    window.addEventListener('pageshow',back);
    return ()=>window.removeEventListener('pageshow',back);
  },[]);
  const path=usePathname();
  if(path==='/admin/login'||path==='/admin/talepler') return children;
  return <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
    <AdminSidebar/><main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
  </div>;
}
