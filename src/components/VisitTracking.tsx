'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { attribution } from '@/lib/crm';

export default function VisitTracking(){
  const path=usePathname();
  useEffect(()=>{if(!path.startsWith('/admin') && path!=='/crm') attribution()},[path]);
  return null;
}
