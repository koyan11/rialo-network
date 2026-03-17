'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, TrendingUp, RefreshCw, Clock } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import { useAppStore } from '../../store'

const cryptoPredictions = [
  {pair:'BTC/USDT',icon:'₿',price:'$67,420',pred:'BULLISH',conf:87,target:'$71,200',change:'+5.6%',pos:true,signals:['RSI Oversold Recovery','Volume Surge +42%','Golden Cross Pattern']},
  {pair:'ETH/USDT',icon:'🔷',price:'$2,847',pred:'NEUTRAL',conf:64,target:'$2,920',change:'+2.5%',pos:true,signals:['Sideways Consolidation','Support at $2,800','Low Volume']},
  {pair:'RLO/USDT',icon:'⚡',price:'$0.0847',pred:'BULLISH',conf:92,target:'$0.0952',change:'+12.4%',pos:true,signals:['Protocol Upgrade Catalyst','Whale Accumulation','Exchange Listing']},
  {pair:'BNB/USDT',icon:'🟡',price:'$421',pred:'BEARISH',conf:71,target:'$398',change:'-5.5%',pos:false,signals:['Death Cross Pattern','RSI Overbought','Resistance Rejection']},
]
const bbfs = {
  date: new Date().toLocaleDateString('id-ID',{weekday:'long',year:'numeric',month:'long',day:'numeric'}),
  bbfs:['1423','2356','8970','3845'],
  twoD:['23','45','67','12','89'],
  threeD:['234','567','891'],
  shio:{current:'Naga',lucky:['Ayam','Kuda'],unlucky:['Tikus','Anjing']},
  analysis:'Berdasarkan analisis pattern 7 hari terakhir, angka dengan digit 2 dan 3 menunjukkan frekuensi tinggi. Posisi kepala cenderung 2-5, ekor 3-8.',
}

export default function AIPredictionPage() {
  const { user } = useAppStore()
  const [tab, setTab] = useState<'crypto'|'bbfs'>('crypto')
  const [refreshing, setRefreshing] = useState(false)
  const [expanded, setExpanded] = useState<string|null>(null)
  const hasAccess = user.isConnected || user.level >= 5

  const handleRefresh = async () => { setRefreshing(true); await new Promise(r=>setTimeout(r,2000)); setRefreshing(false) }

  return (
    <div className="min-h-screen bg-[#060608] grid-bg">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-[#FF0080] opacity-[0.03] blur-[120px]"/>
      </div>
      <Navbar />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-10">
          <span className="section-tag mb-2">AI Engine</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-3 mt-2">AI <span className="neon-text">Predictions</span></h1>
          <p className="text-white/40 text-lg">Institutional-grade intelligence. Updated daily. Powered by Rialo AI v2.</p>
        </div>
        <div className="flex items-center gap-2 p-1 glass-card rounded-xl w-fit mb-8">
          {[{key:'crypto',label:'📊 Crypto Markets'},{key:'bbfs',label:'🎯 BBFS & Numerik'}].map(({key,label}) => (
            <button key={key} onClick={() => setTab(key as 'crypto'|'bbfs')} className={`px-5 py-2.5 rounded-lg text-sm font-display font-semibold transition-all ${tab===key?'bg-gradient-to-r from-[rgba(0,212,255,0.2)] to-[rgba(124,58,237,0.2)] text-white border border-[rgba(0,212,255,0.25)]':'text-white/40 hover:text-white/70'}`}>{label}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {tab === 'crypto' && (
            <motion.div key="crypto" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#06FFA5] animate-pulse"/><span className="text-sm text-white/50 font-mono">Updated: {new Date().toLocaleTimeString()}</span></div>
                <button onClick={handleRefresh} className="flex items-center gap-2 px-4 py-2 btn-glass rounded-lg text-sm"><RefreshCw size={14} className={refreshing?'animate-spin':''}/>Refresh</button>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {cryptoPredictions.map(p => (
                  <motion.div key={p.pair} onClick={() => setExpanded(expanded===p.pair?null:p.pair)} className="glass-card rounded-2xl p-6 cursor-pointer hover:border-[rgba(0,212,255,0.2)] transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3"><div className="text-3xl">{p.icon}</div><div><div className="font-display font-bold">{p.pair}</div><div className="text-sm text-white/40 font-mono">{p.price}</div></div></div>
                      <div className={`text-xs px-3 py-1.5 rounded-full font-mono font-bold border ${p.pred==='BULLISH'?'bg-[rgba(6,255,165,0.1)] text-[#06FFA5] border-[rgba(6,255,165,0.3)]':p.pred==='BEARISH'?'bg-[rgba(255,80,80,0.1)] text-red-400 border-[rgba(255,80,80,0.3)]':'bg-[rgba(255,149,0,0.1)] text-orange-400 border-[rgba(255,149,0,0.3)]'}`}>{p.pred}</div>
                    </div>
                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1.5"><span className="text-white/40">AI Confidence</span><span className="font-mono font-bold" style={{color:p.conf>=80?'#06FFA5':p.conf>=60?'#FFD700':'#FF6060'}}>{p.conf}%</span></div>
                      <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden"><motion.div initial={{width:0}} animate={{width:`${p.conf}%`}} transition={{duration:1,delay:0.2}} className="h-full rounded-full" style={{background:p.conf>=80?'linear-gradient(90deg,#06FFA5,#00D4FF)':'linear-gradient(90deg,#FFD700,#FF9500)'}}/></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div><div className="text-xs text-white/40">Target 24h</div><div className="font-mono font-bold">{p.target}</div></div>
                      <div className={`font-display font-extrabold text-xl ${p.pos?'text-[#06FFA5]':'text-red-400'}`}>{p.pos?'▲':'▼'} {p.change}</div>
                    </div>
                    <AnimatePresence>
                      {expanded===p.pair && (
                        <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="mt-4 pt-4 border-t border-white/[0.06]">
                          <div className="text-xs text-white/40 mb-2 font-mono uppercase">AI Signals</div>
                          <div className="space-y-2">{p.signals.map(s => (<div key={s} className="flex items-center gap-2 text-sm text-white/60"><div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]"/>{s}</div>))}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 p-4 glass-card rounded-xl flex items-center gap-3">
                <Brain size={20} className="text-[#FF0080]"/>
                <div><div className="text-sm font-medium">Powered by Rialo AI v2.0</div><div className="text-xs text-white/40">87.4% historical accuracy. Not financial advice.</div></div>
                <div className="ml-auto badge-verified px-3 py-1.5 rounded-full text-xs font-mono">AI Verified</div>
              </div>
            </motion.div>
          )}
          {tab === 'bbfs' && (
            <motion.div key="bbfs" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}}>
              {!hasAccess ? (
                <div className="text-center py-24">
                  <div className="text-5xl mb-6">🔐</div>
                  <h3 className="font-display font-bold text-2xl mb-3">Premium Feature</h3>
                  <p className="text-white/40 mb-6 max-w-md mx-auto">Connect your wallet and reach Level 5 to unlock AI-powered BBFS predictions.</p>
                  <button className="btn-primary px-8 py-4 rounded-xl font-display font-semibold">Connect Wallet to Access</button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="glass-card rounded-2xl p-5 border border-[rgba(255,0,128,0.15)]">
                    <div className="flex items-center justify-between">
                      <div><span className="section-tag mb-1">AI Prediction</span><div className="font-display font-bold text-lg mt-1">{bbfs.date}</div></div>
                      <div className="flex items-center gap-2"><Clock size={14} className="text-white/40"/><span className="text-sm text-white/40 font-mono">Resets 00:00 WIB</span></div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="glass-card rounded-2xl p-6 border border-[rgba(255,0,128,0.1)]">
                      <div className="flex items-center gap-2 mb-4"><span className="text-2xl">🎯</span><h3 className="font-display font-bold">BBFS (4 Digit)</h3><div className="ml-auto badge-verified px-2 py-1 rounded-full text-xs">92% Conf</div></div>
                      <div className="grid grid-cols-2 gap-3">
                        {bbfs.bbfs.map((num,i) => (
                          <motion.div key={i} initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:i*0.1}} className="text-center py-4 px-3 rounded-xl" style={{background:'linear-gradient(135deg,rgba(255,0,128,0.1),rgba(124,58,237,0.1))',border:'1px solid rgba(255,0,128,0.2)'}}>
                            <div className="font-mono font-bold text-2xl" style={{background:'linear-gradient(135deg,#FF0080,#7C3AED)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>{num}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="glass-card rounded-2xl p-5"><h3 className="font-display font-semibold text-sm mb-3 text-white/60">2D Predictions</h3><div className="flex flex-wrap gap-2">{bbfs.twoD.map((n,i) => (<span key={i} className="px-3 py-1.5 rounded-lg font-mono font-bold text-sm" style={{background:'rgba(0,212,255,0.1)',color:'#00D4FF',border:'1px solid rgba(0,212,255,0.2)'}}>{n}</span>))}</div></div>
                      <div className="glass-card rounded-2xl p-5"><h3 className="font-display font-semibold text-sm mb-3 text-white/60">3D Predictions</h3><div className="flex flex-wrap gap-2">{bbfs.threeD.map((n,i) => (<span key={i} className="px-3 py-1.5 rounded-lg font-mono font-bold text-sm" style={{background:'rgba(124,58,237,0.1)',color:'#7C3AED',border:'1px solid rgba(124,58,237,0.3)'}}>{n}</span>))}</div></div>
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="font-display font-bold text-lg mb-4">🐉 Shio Prediction</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-4 rounded-xl" style={{background:'rgba(0,212,255,0.08)',border:'1px solid rgba(0,212,255,0.2)'}}><div className="text-2xl mb-1">🐉</div><div className="text-sm font-bold text-[#00D4FF]">{bbfs.shio.current}</div><div className="text-xs text-white/40">Periode Aktif</div></div>
                      <div className="text-center p-4 rounded-xl" style={{background:'rgba(6,255,165,0.08)',border:'1px solid rgba(6,255,165,0.2)'}}><div className="text-lg mb-1">✅</div><div className="text-xs font-bold text-[#06FFA5]">{bbfs.shio.lucky.join(' & ')}</div><div className="text-xs text-white/40">Lucky Shio</div></div>
                      <div className="text-center p-4 rounded-xl" style={{background:'rgba(255,80,80,0.08)',border:'1px solid rgba(255,80,80,0.2)'}}><div className="text-lg mb-1">⚠️</div><div className="text-xs font-bold text-red-400">{bbfs.shio.unlucky.join(' & ')}</div><div className="text-xs text-white/40">Hindari</div></div>
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-6 border border-[rgba(255,0,128,0.1)]">
                    <div className="flex items-center gap-2 mb-3"><Brain size={18} className="text-[#FF0080]"/><h3 className="font-display font-semibold">Analisis AI</h3></div>
                    <p className="text-white/60 text-sm leading-relaxed">{bbfs.analysis}</p>
                    <div className="mt-3 text-xs text-white/30 font-mono">⚠️ Prediksi bersifat analitis. Gunakan dengan bijak.</div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  )
}
