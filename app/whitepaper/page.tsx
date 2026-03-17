'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, ChevronRight, ExternalLink } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

const sections = [
  {id:'intro',label:'Introduction'},{id:'problem',label:'Problem'},{id:'solution',label:'Solution'},
  {id:'ecosystem',label:'Ecosystem'},{id:'tokenomics',label:'Tokenomics'},{id:'roadmap',label:'Roadmap'},
  {id:'security',label:'Security'},{id:'conclusion',label:'Conclusion'},
]
const tokenDist = [
  {label:'Community & Rewards',pct:35,color:'#00D4FF'},
  {label:'Protocol Development',pct:25,color:'#7C3AED'},
  {label:'Ecosystem Fund',pct:15,color:'#06FFA5'},
  {label:'Team & Advisors',pct:15,color:'#FFD700'},
  {label:'Seed & Private',pct:10,color:'#FF0080'},
]
const roadmapItems = [
  {q:'Q1 2025',items:['Seed round completed ($2.4M)','Core protocol development','Smart contract architecture'],done:true},
  {q:'Q2 2025',items:['Team expansion (18 engineers)','Private Devnet launch','Wallet & API integration'],done:true},
  {q:'Q3 2025',items:['Public beta launch','Data providers onboarding','Community program launch'],done:true},
  {q:'Q4 2025',items:['Testnet v1 deployment','dApps onboarding','Bridge v1 launch'],done:false},
  {q:'2026 🚀',items:['Mainnet launch','Full DEX deployment','DAO governance','AI Engine v2.0'],done:false,highlight:true},
  {q:'Beyond',items:['Cross-chain expansion','AI model upgrades','Institutional partnerships'],done:false},
]

export default function WhitepaperPage() {
  const [activeSection, setActiveSection] = useState('intro')
  return (
    <div className="min-h-screen bg-[#060608]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="text-center mb-16">
          <span className="section-tag mb-3">Official Document</span>
          <h1 className="font-display font-extrabold text-5xl md:text-6xl mb-4 mt-3">Rialo <span className="neon-text">Whitepaper</span></h1>
          <p className="text-white/40 text-lg mb-6">Version 1.4 · March 2025</p>
          <div className="flex items-center justify-center gap-4">
            <button className="btn-primary px-6 py-3 rounded-xl font-display font-semibold text-sm flex items-center gap-2"><FileText size={16}/>Download PDF</button>
            <button className="btn-glass px-6 py-3 rounded-xl font-display font-semibold text-sm flex items-center gap-2">View on IPFS<ExternalLink size={14}/></button>
          </div>
        </div>
        <div className="grid lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="sticky top-24 glass-card rounded-2xl p-5">
              <div className="text-xs text-white/40 mb-4 font-mono uppercase tracking-wider">Contents</div>
              <nav className="space-y-1">
                {sections.map(s => (
                  <button key={s.id} onClick={() => { setActiveSection(s.id); document.getElementById(s.id)?.scrollIntoView({behavior:'smooth',block:'start'}) }} className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-left transition-all ${activeSection===s.id?'bg-[rgba(0,212,255,0.1)] text-[#00D4FF] border border-[rgba(0,212,255,0.2)]':'text-white/40 hover:text-white hover:bg-white/[0.03]'}`}>
                    <ChevronRight size={12} className={activeSection===s.id?'text-[#00D4FF]':''}/>{s.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
          <div className="lg:col-span-3 space-y-16">
            {[
              {id:'intro',num:'01',title:'Introduction',content:'Rialo Network is a next-generation DeFi protocol that merges artificial intelligence with blockchain technology to create a comprehensive financial ecosystem. At its core, Rialo introduces the RLO token — a multi-utility asset powering staking, governance, AI access, and cross-chain interoperability.'},
              {id:'problem',num:'02',title:'Problem',content:'The DeFi ecosystem suffers from fragmentation, lack of AI integration, poor user experience, and centralized information asymmetry. Users must navigate dozens of protocols, lack data-driven insights, and face high barriers to entry.'},
              {id:'solution',num:'03',title:'Solution',content:'Rialo Network addresses these challenges through an integrated protocol stack combining DeFi primitives with an on-chain AI engine, accessible through a single unified interface with gamified incentives driving daily engagement.'},
            ].map(({id,num,title,content}) => (
              <motion.section key={id} id={id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
                <div className="flex items-center gap-3 mb-6"><span className="text-xs font-mono text-white/30">{num}</span><h2 className="font-display font-extrabold text-3xl">{title}</h2></div>
                <p className="text-white/60 leading-relaxed">{content}</p>
              </motion.section>
            ))}
            {/* Tokenomics */}
            <motion.section id="tokenomics" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
              <div className="flex items-center gap-3 mb-6"><span className="text-xs font-mono text-white/30">05</span><h2 className="font-display font-extrabold text-3xl">Tokenomics</h2></div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="font-display font-semibold mb-2">Total Supply</h3>
                  <div className="text-4xl font-display font-extrabold neon-text mb-4">1,000,000,000</div>
                  <div className="space-y-2 text-sm">{[['Standard','ERC-20 / BEP-20'],['Initial Price','$0.0847'],['Vesting','Team: 24mo'],['Burn','1% swap fees']].map(([k,v]) => (<div key={k} className="flex justify-between border-b border-white/[0.04] pb-2"><span className="text-white/40">{k}</span><span className="font-mono text-white/70">{v}</span></div>))}</div>
                </div>
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="font-display font-semibold mb-4">Distribution</h3>
                  <div className="space-y-3">{tokenDist.map(({label,pct,color}) => (<div key={label}><div className="flex justify-between text-sm mb-1.5"><span className="text-white/60">{label}</span><span className="font-mono font-bold" style={{color}}>{pct}%</span></div><div className="h-2 bg-white/[0.05] rounded-full overflow-hidden"><motion.div initial={{width:0}} whileInView={{width:`${pct}%`}} viewport={{once:true}} transition={{duration:1,delay:0.2}} className="h-full rounded-full" style={{background:color,boxShadow:`0 0 8px ${color}60`}}/></div></div>))}</div>
                </div>
              </div>
            </motion.section>
            {/* Roadmap */}
            <motion.section id="roadmap" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
              <div className="flex items-center gap-3 mb-6"><span className="text-xs font-mono text-white/30">06</span><h2 className="font-display font-extrabold text-3xl">Roadmap</h2></div>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D4FF] via-[#7C3AED] to-transparent"/>
                <div className="space-y-6 pl-12">
                  {roadmapItems.map(({q,items,done,highlight}) => (
                    <div key={q} className="relative">
                      <div className={`absolute -left-9 w-5 h-5 rounded-full border-2 flex items-center justify-center ${done?'bg-[#06FFA5] border-[#06FFA5]':highlight?'border-[#00D4FF] bg-[rgba(0,212,255,0.2)]':'border-white/20 bg-[#060608]'}`}>
                        {done&&<span className="text-black text-xs">✓</span>}
                        {highlight&&<div className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse"/>}
                      </div>
                      <div className={`glass-card rounded-xl p-5 border ${highlight?'border-[rgba(0,212,255,0.3)] glow-blue':done?'border-[rgba(6,255,165,0.15)]':'border-white/[0.06]'}`}>
                        <div className={`font-display font-bold mb-3 ${highlight?'text-[#00D4FF]':done?'text-[#06FFA5]':'text-white'}`}>{q}</div>
                        <ul className="space-y-1.5">{items.map(item => (<li key={item} className="flex items-center gap-2 text-sm text-white/60"><div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${done?'bg-[#06FFA5]':highlight?'bg-[#00D4FF]':'bg-white/20'}`}/>{item}</li>))}</ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
            {/* Security & Conclusion */}
            <motion.section id="security" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
              <div className="flex items-center gap-3 mb-6"><span className="text-xs font-mono text-white/30">07</span><h2 className="font-display font-extrabold text-3xl">Security</h2></div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[{title:'Smart Contract Audit',org:'CertiK',status:'Passed',icon:'🔒'},{title:'Bug Bounty',org:'Immunefi',status:'$500K pool',icon:'🐛'},{title:'Bridge Security',org:'Multi-Sig 5/7',status:'Operational',icon:'🌉'},{title:'Insurance Fund',org:'Nexus Mutual',status:'$5M Coverage',icon:'🛡️'}].map(({title,org,status,icon}) => (
                  <div key={title} className="glass-card rounded-xl p-5 flex items-start gap-3"><span className="text-2xl">{icon}</span><div><div className="font-display font-semibold text-white mb-1">{title}</div><div className="text-xs text-white/40 mb-1">{org}</div><div className="badge-verified px-2 py-0.5 rounded-full text-xs inline-block">{status}</div></div></div>
                ))}
              </div>
            </motion.section>
            <motion.section id="conclusion" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
              <div className="flex items-center gap-3 mb-6"><span className="text-xs font-mono text-white/30">08</span><h2 className="font-display font-extrabold text-3xl">Conclusion</h2></div>
              <div className="glass-card rounded-2xl p-8 border border-[rgba(0,212,255,0.1)] bg-gradient-to-br from-[rgba(0,212,255,0.03)] to-[rgba(124,58,237,0.03)]">
                <p className="text-white/70 leading-relaxed text-lg">Rialo Network represents the convergence of decentralized finance and artificial intelligence. By building an integrated ecosystem where every feature reinforces the others, we create sustainable value for every participant. The 2026 Mainnet launch marks our commitment to building the infrastructure for next-generation decentralized finance.</p>
                <div className="mt-6 flex items-center gap-2"><div className="badge-verified px-3 py-1.5 rounded-full text-sm">AI Verified Protocol</div><div className="badge-verified px-3 py-1.5 rounded-full text-sm">Blockchain Powered</div></div>
              </div>
            </motion.section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
