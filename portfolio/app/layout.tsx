import type { Metadata } from 'next'; import './globals.css';
export const metadata: Metadata = {title:'Resta Nugroho — Creative Technologist',description:'Software engineering, digital ventures and graphic design.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}