import { lookupSession } from '@/lib/sessionLookup';
import { NextResponse, type NextRequest } from 'next/server';

export async function proxy(request:NextRequest) {
  const path=request.nextUrl.pathname;
  if (path==='/crm') return NextResponse.redirect(new URL('/admin/talepler',request.url));
  if (path!=='/admin/login') {
    const crm=path==='/admin/talepler';
    const user=await lookupSession(request.cookies.get('admin_session')?.value);
    if(!user)return NextResponse.redirect(new URL(crm?'/admin/login':'/admin/login?next=admin',request.url));
    if(!crm&&!user.manager)return NextResponse.redirect(new URL('/admin/talepler',request.url));
  }
  const res=NextResponse.next();
  res.headers.set('X-Robots-Tag','noindex, nofollow');
  res.headers.set('Cache-Control','private, no-store');
  return res;
}
export const config={matcher:['/admin/:path*','/crm']};
