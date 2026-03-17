import type{Metadata}from'next'
import{Syne,DM_Sans,Space_Mono}from'next/font/google'
import'../styles/globals.css'
const syne=Syne({subsets:['latin'],variable:'--font-syne',weight:['400','500','600','700','800']})
const dmSans=DM_Sans({subsets:['latin'],variable:'--font-dm-sans',weight:['300','400','500','600']})
const spaceMono=Space_Mono({subsets:['latin'],variable:'--font-space-mono',weight:['400','700']})
export const metadata:Metadata={title:'Rialo Network — Decentralized Intelligence Protocol',description:'Next-gen DeFi powered by AI. Stake RLO, earn rewards, access AI predictions.'}
export default function RootLayout({children}:{children:React.ReactNode}){
return(<html lang="en" className={`${syne.variable} ${dmSans.variable} ${spaceMono.variable}`}><body className="bg-[#060608] text-white antialiased">{children}</body></html>)
}
