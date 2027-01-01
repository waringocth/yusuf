import { readdir, mkdir, writeFile, readFile, stat, unlink } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
import path from 'node:path';

const require=createRequire(import.meta.url);
const sharp=createRequire(require.resolve('next/package.json'))('sharp');
const run=promisify(execFile);
const dir='public/kafile';
const content={portrait:'',photos:[],videos:[]};
const files=(await readdir('public',{withFileTypes:true})).filter(f=>f.isFile())
  .map(f=>f.name).filter(name=>/^(nej|whatsapp)/i.test(name))
  .sort((a,b)=>a.localeCompare(b,'tr',{numeric:true}));
await mkdir(dir,{recursive:true});
const images=[];
const seen=new Set();
for(const name of files){
  if(!/\.(jpe?g|png|webp|avif|mp4|m4v|mov|webm)$/i.test(name))continue;
  const guide=/^nej/i.test(name);
  const src=path.resolve('public',name);
  if(!(await stat(src)).size)continue;
  const hash=createHash('sha256').update(await readFile(src)).digest('hex').slice(0,20);
  if(seen.has(hash))continue;
  seen.add(hash);
  const base=dir+'/'+hash;
  const url='/kafile/'+hash;
  try{
    if(/\.(mp4|m4v|mov|webm)$/i.test(name)){
      if(guide)continue;
      const ffmpeg=process.platform==='linux'&&process.arch==='x64'?
        require.resolve('@ffmpeg-installer/linux-x64/ffmpeg'):'ffmpeg';
      const args=['-nostdin','-hide_banner','-loglevel','error','-y'];
      await run(ffmpeg,[...args,'-i',src,'-map','0:v:0','-map','0:a:0?','-map_metadata','-1',
        '-vf',"scale='min(1280,iw)':'min(1280,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2",
        '-vcodec','libx264','-pix_fmt','yuv420p','-threads','2','-preset','veryfast','-crf','25',
        '-acodec','aac','-b:a','96k','-movflags','+faststart',base+'.mp4'],{timeout:120000});
      await run(ffmpeg,[...args,'-i',base+'.mp4','-frames:v','1',base+'.png']);
      await sharp(base+'.png').resize({width:900,withoutEnlargement:true}).webp({quality:80}).toFile(base+'-cover.webp');
      await unlink(base+'.png');
      content.videos.push({video:true,src:url+'.mp4',preview:url+'-cover.webp'});
      continue;
    }
    const meta=await sharp(src).metadata();
    const score=Math.min(meta.width,meta.height);
    images.push({src,base,url,guide,score,vertical:meta.height>=meta.width});
  }catch{console.warn('Umre media skipped:',name)}
}
images.sort((a,b)=>b.score-a.score);
const portrait=images.find(f=>f.guide&&f.vertical)||images.find(f=>f.guide);
for(const item of images){
  if(item.guide&&item!==portrait)continue;
  const {src,base,url,guide}=item;
  const image=sharp(src).rotate();
  const max=guide?1000:1720;
  await image.clone().resize(max,max,{fit:'inside',withoutEnlargement:true}).webp({quality:84}).toFile(base+'.webp');
  if(guide){content.portrait=url+'.webp';continue}
  await image.clone().resize(760,570,{fit:'cover',position:sharp.strategy.attention,withoutEnlargement:true})
    .webp({quality:78}).toFile(base+'-small.webp');
  content.photos.push({src:url+'.webp',preview:url+'-small.webp'});
}
await writeFile('src/data/umre-media.json',JSON.stringify(content,null,2)+'\n');
console.log('Umre media:',files.length,'sources,',Number(!!content.portrait),'guide,',content.photos.length,'photos,',content.videos.length,'videos');
