import AdminFrame from './AdminFrame';
export const metadata={manifest:'/crm.webmanifest',appleWebApp:{capable:true,title:'Kılınç CRM'},robots:{index:false,follow:false}};
export const viewport={themeColor:'#0c2c40'};
export default function Layout({children}:{children:React.ReactNode}){
  return <AdminFrame>{children}</AdminFrame>
}