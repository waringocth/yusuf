'use client';

import { usePathname } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
export default function AdminLayout({children}:{children:React.ReactNode}) {
  const path=usePathname();
  if(path==='/admin/login'||path==='/admin/talepler') return children;
  return <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
    <AdminSidebar/><main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
  </div>;
}
