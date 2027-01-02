'use client';
import {useState} from 'react';
import {signIn} from '@/app/actions/accounts';
import {sendOtp,verifyOtp} from '@/app/actions/auth';
import '../talepler/crm.css';

export default function Login(){
  const [step,set]=useState<'login'|'mail'|'code'>('login'),[email,mail]=useState(''),[busy,wait]=useState(false),[error,fail]=useState('');
  const normal=step==='login';
  return <main className="kcrm signin"><section>
    <img src="/favicon.svg" width="58" height="58" alt="Kılınç Turizm"/>
    <h1>{normal?'Kılınç CRM':'Yönetici doğrulaması'}</h1>
    <p>{normal?'Müşteri takibi ve rezervasyonlar':step==='mail'?'İlk kurulum veya şifre yenileme için kayıtlı yönetici adresinizi girin.':email+' adresine gönderilen kodu girin.'}</p>
    <form className="fields" key={step} onSubmit={async e=>{
      e.preventDefault();if(busy)return;
      const data=new FormData(e.currentTarget),get=(k:string)=>String(data.get(k)||'');
      wait(true);fail('');
      try{
        if(normal){
          const problem=await signIn(get('username'),get('password'));
          if(problem){fail(problem);return}
        }else if(step==='mail'){
          const address=get('email').trim();
          const r=await sendOtp(address);
          if(!r.success){fail(r.error||'Kod gönderilemedi.');return}
          mail(address);set('code');return;
        }else{
          const r=await verifyOtp(email,get('code'));
          if(!r.success){fail(r.error||'Kod geçersiz.');return}
        }
        location.replace(new URLSearchParams(location.search).get('next')==='admin'?'/admin':'/admin/talepler');
      }catch{fail('Giriş yapılamadı. Bağlantınızı kontrol edin.')}finally{wait(false)}
    }}>
    {normal?<><label className="wide">Kullanıcı adı<input autoCapitalize="none" autoComplete="username" name="username" required maxLength={32}/></label>
      <label className="wide">Şifre<input type="password" name="password" autoComplete="current-password" maxLength={128} required/></label></>:
      step==='mail'?<label className="wide">Yönetici e-postası<input type="email" name="email" autoComplete="email" required/></label>:
      <label className="wide">Doğrulama kodu<input name="code" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" required/></label>}
    {error&&<p className="wide" role="alert">{error}</p>}
    <button disabled={busy} className="wide primary save">{busy?'Bekleyin…':step==='mail'?'Kod gönder':'Giriş yap'}</button>
    </form>
    <button disabled={busy} onClick={()=>{fail('');set(normal?'mail':'login')}}>{normal?'İlk giriş veya yönetici şifremi unuttum':'Kullanıcı adıyla giriş'}</button>
  </section></main>
}