'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpDown, Settings, ChevronDown, TrendingUp } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import { useAppStore } from '../../store'

const tokens = {
  RLO: { symbol:'RLO', name:'Rialo', icon:'⚡', price:0.0847, color:'#00D4FF' },
  USDT: { symbol:'USDT', name:'Tether USD', icon:'💵', price:1.00, color:'#26A17B' },
  ETH: { symbol:'ETH', name:'Ethereum', icon:'🔷', price:2847.50, color:'#627EEA' },
  BTC: { symbol:'BTC', name:'Bitcoin', icon:'₿', price:67420.00, color:'#F7931A' },
}
type TK = keyof typeof tokens

const chartData = [0.072,0.075,0.071,0.078,0.074,0.079,0.082,0.080,0.083,0.0847].map((p,i)=>({x:i,y:p}))

export default function SwapPage() {
  const { addActivity } = useAppStore()
  const [from, setFrom] = useState<TK>('RLO')
  const [to, setTo] = useState<TK>('USDT')
  const [fromAmt, setFromAmt] = useState('')
  const [slippage, setSlippage] = useState('0.5')
  const [showSettings, setShowSettings] = useState(false)
  const [showFromDrop, setShowFromDrop] = useState(false)
  const [showToDrop, setShowToDrop] = useState(false)
  const [swapping, setSwapping] = useState(false)

  const fromToken = tokens[from]
  const toToken = tokens[to]
  const rate = fromToken.price / toToken.price
  const toAmt = fromAmt ? (parseFloat(fromAmt) * rate).toFixed(6) : ''
  const impact = fromAmt ? Math.min(parseFloat(fromAmt) * 0.00002, 2.5).toFixed(2) : '0.00'
  const fee = fromAmt ? (parseFloat(fromAmt) * 0.001).toFixed(4) : '0.0000'

  const handleSwap = () => {
    setSwapping(true)
    setTimeout(() => {
      addActivity({ type:'swap', description:`Swapped ${fromAmt} ${from} → ${to}` })
      setSwapping(false)
      setFromAmt('')
    }, 2000)
  }

  const flip = () => { setFrom(to); setTo(from); setFromAmt(toAmt) }

  return (
    <div className="min-h-screen bg-[#060608] grid-bg">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-[#7C3AED] opacity-[0.04] blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-[#00D4FF] opacity-[0.04] blur-[100px]" />
      </div>
      <Navbar />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-10">
          <span className="section-tag mb-2">DEX</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-3 mt-2">Swap <span className="neon-text">Instantly</span></h1>
          <p className="text-white/40 text-lg">Trade RLO pairs with deep liquidity and minimal slippage.</p>
        </div>
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Swap Card */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-6 border border-white/[0.06]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-semibold text-lg">Swap</h2>
                <button onClick={() => setShowSettings(!showSettings)} className="p-2 rounded-lg btn-glass">
                  <Settings size={16} className={showSettings ? 'text-[#00D4FF]' : 'text-white/60'} />
                </button>
              </div>
              <AnimatePresence>
                {showSettings && (
                  <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="mb-5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="text-xs text-white/40 mb-3 font-mono uppercase">Slippage Tolerance</div>
                    <div className="flex gap-2">
                      {['0.1','0.5','1.0'].map(s => (
                        <button key={s} onClick={() => setSlippage(s)} className={`flex-1 py-2 rounded-lg text-sm font-mono transition-colors ${slippage===s ? 'bg-[rgba(0,212,255,0.15)] text-[#00D4FF] border border-[rgba(0,212,255,0.3)]' : 'glass-card text-white/50'}`}>{s}%</button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {/* From */}
              <div className="relative mb-2">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-white/40">From</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setShowFromDrop(!showFromDrop)} className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card">
                      <span className="text-xl">{fromToken.icon}</span>
                      <span className="font-display font-bold">{from}</span>
                      <ChevronDown size={14} className="text-white/40" />
                    </button>
                    <input type="number" value={fromAmt} onChange={e => setFromAmt(e.target.value)} placeholder="0.00" className="flex-1 bg-transparent text-right text-2xl font-display font-bold outline-none placeholder-white/20" />
                  </div>
                  {fromAmt && <div className="text-right text-xs text-white/30 mt-1 font-mono">≈ ${(parseFloat(fromAmt)*fromToken.price).toFixed(2)}</div>}
                </div>
                <AnimatePresence>
                  {showFromDrop && (
                    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className="absolute top-full left-0 right-0 mt-2 glass-card rounded-xl p-2 z-10">
                      {Object.entries(tokens).filter(([k]) => k !== to).map(([key, t]) => (
                        <button key={key} onClick={() => { setFrom(key as TK); setShowFromDrop(false) }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.05]">
                          <span className="text-xl">{t.icon}</span>
                          <div className="text-left"><div className="text-sm font-bold">{t.symbol}</div><div className="text-xs text-white/40">{t.name}</div></div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {/* Flip */}
              <div className="flex justify-center my-2">
                <button onClick={flip} className="p-2 rounded-xl glass-card border border-[rgba(0,212,255,0.2)] hover:bg-[rgba(0,212,255,0.1)] group">
                  <ArrowUpDown size={18} className="text-[#00D4FF] group-hover:rotate-180 transition-transform duration-300" />
                </button>
              </div>
              {/* To */}
              <div className="relative mb-5">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center justify-between mb-3"><span className="text-xs text-white/40">To</span></div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setShowToDrop(!showToDrop)} className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card">
                      <span className="text-xl">{toToken.icon}</span>
                      <span className="font-display font-bold">{to}</span>
                      <ChevronDown size={14} className="text-white/40" />
                    </button>
                    <div className="flex-1 text-right text-2xl font-display font-bold text-white/70">{toAmt || '0.00'}</div>
                  </div>
                  {toAmt && <div className="text-right text-xs text-white/30 mt-1 font-mono">≈ ${(parseFloat(toAmt)*toToken.price).toFixed(2)}</div>}
                </div>
                <AnimatePresence>
                  {showToDrop && (
                    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className="absolute top-full left-0 right-0 mt-2 glass-card rounded-xl p-2 z-10">
                      {Object.entries(tokens).filter(([k]) => k !== from).map(([key, t]) => (
                        <button key={key} onClick={() => { setTo(key as TK); setShowToDrop(false) }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.05]">
                          <span className="text-xl">{t.icon}</span>
                          <div className="text-left"><div className="text-sm font-bold">{t.symbol}</div></div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {/* Details */}
              {fromAmt && (
                <motion.div initial={{opacity:0}} animate={{opacity:1}} className="mb-5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-2">
                  {[['Rate',`1 ${from} = ${rate.toFixed(6)} ${to}`],['Price Impact',`${impact}%`],['Network Fee',`${fee} ${from}`],['Slippage',`${slippage}%`]].map(([l,v]) => (
                    <div key={l} className="flex justify-between text-xs"><span className="text-white/40">{l}</span><span className="font-mono text-white/70">{v}</span></div>
                  ))}
                </motion.div>
              )}
              <button onClick={handleSwap} disabled={!fromAmt||parseFloat(fromAmt)<=0||swapping} className="w-full btn-primary py-4 rounded-xl font-display font-semibold text-base">
                {swapping ? <span className="flex items-center justify-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Swapping...</span> : !fromAmt ? 'Enter Amount' : `Swap ${from} → ${to}`}
              </button>
            </div>
          </div>
          {/* Chart */}
          <div className="lg:col-span-3 space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-2">
                <div><div className="font-display font-bold text-xl">{from}/{to}</div><div className="text-3xl font-display font-extrabold neon-text mt-1">{rate.toFixed(6)}</div></div>
                <div className="badge-verified px-3 py-1.5 rounded-full flex items-center gap-2 text-xs"><TrendingUp size={12}/>+3.24% (24h)</div>
              </div>
              <div className="h-48 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}><Line type="monotone" dataKey="y" stroke="#00D4FF" strokeWidth={2} dot={false}/><Tooltip contentStyle={{background:'rgba(10,10,18,0.95)',border:'1px solid rgba(0,212,255,0.2)',borderRadius:'8px',fontSize:'12px'}} itemStyle={{color:'#00D4FF'}}/></LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[['$4.2M','24h Volume'],['$28.4M','Liquidity'],['142,847','Total Swaps']].map(([v,l]) => (
                <div key={l} className="glass-card rounded-xl p-4 text-center"><div className="text-xl font-display font-bold neon-text">{v}</div><div className="text-xs text-white/40 mt-1">{l}</div></div>
              ))}
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display font-semibold text-sm mb-4 text-white/60 uppercase tracking-widest">Popular Pairs</h3>
              <div className="space-y-3">
                {[{pair:'RLO/USDT',price:'$0.0847',change:'+3.24%',vol:'$1.8M',pos:true},{pair:'RLO/ETH',price:'0.0000297 ETH',change:'+1.85%',vol:'$980K',pos:true},{pair:'RLO/BTC',price:'0.00000126 BTC',change:'-0.42%',vol:'$620K',pos:false}].map(p => (
                  <div key={p.pair} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                    <div><div className="font-display font-semibold text-sm">{p.pair}</div><div className="text-xs text-white/30 font-mono">{p.price}</div></div>
                    <div className="text-center"><div className="text-xs text-white/40">Vol 24h</div><div className="text-sm font-mono">{p.vol}</div></div>
                    <div className={`text-sm font-mono font-bold ${p.pos ? 'text-[#06FFA5]' : 'text-red-400'}`}>{p.change}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
