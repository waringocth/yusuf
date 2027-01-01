import { ImageResponse } from 'next/og';
import { createElement } from 'react';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
export async function GET(_:Request,{params}:{params:Promise<{size:string}>}){
  const {size}=await params;
  if(!['192','512'].includes(size))return new Response(null,{status:404});
  const width=Number(size);
  const logo=await readFile(path.join(process.cwd(),'public/favicon.svg'),'base64');
  return new ImageResponse(createElement('div',{style:{display:'flex',width,height:width,background:'#032538'}},
    createElement('img',{src:'data:image/svg+xml;base64,'+logo,width,height:width})),{width,height:width});
}