import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request:NextRequest) {
  const path=request.nextUrl.pathname;
  if (path==='/crm') return NextResponse.redirect(new URL('/admin/talepler',request.url));
  if (path!=='/admin/login' && !/^[a-f0-9]{64}$/.test(request.cookies.get('admin_session')?.value||'')) {
    return NextResponse.redirect(new URL('/admin/login',request.url));
  }
  const res=NextResponse.next();
  res.headers.set('X-Robots-Tag','noindex, nofollow');
  res.headers.set('Cache-Control','private, no-store');
  return res;
}
export const config={matcher:['/admin/:path*','/crm']};
