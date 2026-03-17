'use client'
import Link from'next/link'
import{Zap,Twitter,Github,MessageCircle}from'lucide-react'
export default function Footer(){return(
<footer className="border-t border-white/[0.06] bg-[rgba(6,6,8,0.8)] backdrop-blur-xl mt-32">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
<div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
<div>
<div className="flex items-center gap-2 mb-4"><div className="relative w-8 h-8"><div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] rounded-lg"/><div className="absolute inset-0 flex items-center justify-center"><Zap size={16} className="text-white fill-white"/></div></div><span className="font-display font-bold text-lg neon-text">RIALO NETWORK</span></div>
<p className="text-white/40 text-sm leading-relaxed mb-5">Decentralized Intelligence Protocol. The future of DeFi meets AI.</p>
<div className="flex items-center gap-3">{[Twitter,Github,MessageCircle].map((Icon,i)=>(<a key={i} href="#" className="w-9 h-9 glass-card rounded-lg flex items-center justify-center text-white/40 hover:text-[#00D4FF] transition-colors"><Icon size={16}/></a>))}</div>
</div>
<div><h4 className="font-display font-semibold text-sm mb-4 text-white/60 tracking-widest uppercase">Protocol</h4><ul className="space-y-3">{['Staking','Swap','Bridge','Rewards','Whitepaper'].map(item=>(<li key={item}><Link href={`/${item.toLowerCase()}`} className="text-sm text-white/40 hover:text-[#00D4FF] transition-colors">{item}</Link></li>))}</ul></div>
<div><h4 className="font-display font-semibold text-sm mb-4 text-white/60 tracking-widest uppercase">Explore</h4><ul className="space-y-3">{[['Learn','/learn'],['AI Predictions','/ai-prediction'],['Admin','/admin'],['Whitepaper','/whitepaper']].map(([l,h])=>(<li key={l as string}><Link href={h as string} className="text-sm text-white/40 hover:text-[#00D4FF] transition-colors">{l}</Link></li>))}</ul></div>
<div><h4 className="font-display font-semibold text-sm mb-4 text-white/60 tracking-widest uppercase">Status</h4>
<div className="space-y-3">{[['All Systems','Operational'],['Smart Contracts','Verified'],['AI Engine','Active'],['Bridge','Active']].map(([l,s])=>(<div key={l as string} className="flex items-center justify-between"><span className="text-sm text-white/40">{l}</span><div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-[#06FFA5] animate-pulse"/><span className="text-xs font-mono text-[#06FFA5]">{s}</span></div></div>))}</div>
<div className="mt-5 p-3 glass-card rounded-xl"><div className="text-xs text-white/30 mb-1 font-mono">TOTAL VALUE LOCKED</div><div className="text-lg font-display font-bold neon-text">$48.2M</div></div>
</div>
</div>
<div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/[0.06] gap-4">
<p className="text-xs text-white/25 font-mono">© 2025 Rialo Network. All rights reserved.</p>
<div className="badge-verified px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs"><div className="w-1.5 h-1.5 rounded-full bg-[#06FFA5] animate-pulse"/>AI Verified Protocol</div>
</div>
</div>
</footer>
)}
