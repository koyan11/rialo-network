'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronDown, Shield, CheckCircle, Loader } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import { useAppStore } from '../../store'

const chains = [
  { id:'ETH', name:'Ethereum', icon:'🔷', color:'#627EEA', fee:'~$4.50' },
  { id:'BSC', name:'BNB Chain', icon:'🟡', color:'#F3BA2F', fee:'~$0.20' },
  { id:'MATIC', name:'Polygon', icon:'🔴', color:'#8247E5', fee:'~$0.01' },
  { id:'ARB', name:'Arbitrum', icon:'🔵', color:'#28A0F0', fee:'~$0.15' },
]
type BridgeStatus = 'idle'|'initiating'|'signing'|'confirming'|'complete'

export default function BridgePage() {
  const { user, addActivity } = useAppStore()
  const [fromChain, setFromChain] = useState('ETH')
  const [toChain, setToChain] = useState('BSC')
  const [amount, setAmount] = useState('')
  const [showFrom, setShowFrom] = useState(false)
  const [showTo, setShowTo] = useState(false)
  const [status, setStatus] = useState<BridgeStatus>('idle')
  const [txHash, setTxHash] = useState('')

  const from = chains.find(c => c.id === fromChain)!
  const to = chains.find(c => c.id === toChain)!
  const receiveAmt = amount ? (parseFloat(amount) * 0.999).toFixed(4) : ''

  const handleBridge = async () => {
    if (!amount) return
    setStatus('initiating'); await new Promise(r => setTimeout(r,1200))
    setStatus('signing'); await new Promise(r => setTimeout(r,1500))
    setStatus('confirming')
    setTxHash('0x' + Math.random().toString(16).substr(2,64))
    await new Promise(r => setTimeout(r,2000))
    setStatus('complete')
    addActivity({ type:'bridge', description:`Bridged ${amount} RLO ${fromChain} → ${toChain}` })
  }

  const steps = [
    { key:'initiating', label:'Initiating Bridge', desc:'Preparing cross-chain transaction' },
    { key:'signing', label:'Awaiting Signature', desc:'Sign transaction in your wallet' },
    { key:'confirming', label:'Confirming', desc:'Waiting for block confirmations' },
    { key:'complete', label:'Complete', desc:'Assets delivered to destination' },
  ]
  const curStep = steps.findIndex(s => s.key === status)

  return (
    <div className="min-h-screen bg-[#060608] grid-bg">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-20 w-80 h-80 rounded-full bg-[#06FFA5] opacity-[0.03] blur-[100px]" />
      </div>
      <Navbar />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-10">
          <span className="section-tag mb-2">Cross-Chain Bridge</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-3 mt-2">Bridge <span className="neon-text">Seamlessly</span></h1>
          <p className="text-white/40 text-lg">Move RLO across chains in minutes. Secured by multi-sig.</p>
        </div>
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-6 border border-white/[0.06]">
              <h2 className="font-display font-semibold text-lg mb-6">Transfer Details</h2>
              <div className="flex items-center gap-4 mb-6">
                {/* From Chain */}
                <div className="flex-1 relative">
                  <div className="text-xs text-white/40 mb-2 font-mono">FROM</div>
                  <button onClick={() => setShowFrom(!showFrom)} className="w-full flex items-center gap-3 p-4 rounded-xl glass-card border border-white/[0.06] hover:border-white/[0.15]" style={{borderColor:showFrom?from.color+'40':undefined}}>
                    <span className="text-2xl">{from.icon}</span>
                    <div className="text-left flex-1"><div className="font-display font-bold text-sm">{from.name}</div><div className="text-xs text-white/30 font-mono">{from.id}</div></div>
                    <ChevronDown size={14} className="text-white/40" />
                  </button>
                  <AnimatePresence>
                    {showFrom && (
                      <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className="absolute top-full left-0 right-0 mt-2 glass-card rounded-xl p-2 z-20">
                        {chains.filter(c => c.id !== toChain).map(chain => (
                          <button key={chain.id} onClick={() => { setFromChain(chain.id); setShowFrom(false) }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.05]">
                            <span className="text-xl">{chain.icon}</span>
                            <div className="text-left"><div className="text-sm font-bold">{chain.name}</div><div className="text-xs text-white/40">Fee: {chain.fee}</div></div>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="flex-shrink-0 flex items-end pb-1">
                  <div className="p-2 rounded-xl bg-gradient-to-r from-[rgba(0,212,255,0.15)] to-[rgba(124,58,237,0.15)] border border-[rgba(0,212,255,0.2)]">
                    <ArrowRight size={18} className="text-[#00D4FF]" />
                  </div>
                </div>
                {/* To Chain */}
                <div className="flex-1 relative">
                  <div className="text-xs text-white/40 mb-2 font-mono">TO</div>
                  <button onClick={() => setShowTo(!showTo)} className="w-full flex items-center gap-3 p-4 rounded-xl glass-card border border-white/[0.06] hover:border-white/[0.15]">
                    <span className="text-2xl">{to.icon}</span>
                    <div className="text-left flex-1"><div className="font-display font-bold text-sm">{to.name}</div><div className="text-xs text-white/30 font-mono">{to.id}</div></div>
                    <ChevronDown size={14} className="text-white/40" />
                  </button>
                  <AnimatePresence>
                    {showTo && (
                      <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className="absolute top-full left-0 right-0 mt-2 glass-card rounded-xl p-2 z-20">
                        {chains.filter(c => c.id !== fromChain).map(chain => (
                          <button key={chain.id} onClick={() => { setToChain(chain.id); setShowTo(false) }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.05]">
                            <span className="text-xl">{chain.icon}</span>
                            <div className="text-left"><div className="text-sm font-bold">{chain.name}</div><div className="text-xs text-white/40">Fee: {chain.fee}</div></div>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              {/* Amount */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-white/40 font-mono">AMOUNT</span>
                  <span className="text-xs text-white/30 font-mono">Balance: {user.balance.toFixed(0)} RLO</span>
                </div>
                <div className="relative">
                  <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter RLO amount" className="input-glass w-full px-5 py-4 rounded-xl text-xl font-display font-bold pr-24" />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <span className="text-sm text-white/40 font-mono">RLO</span>
                    <button onClick={() => setAmount(String(Math.floor(user.balance)))} className="text-xs px-2 py-1 rounded glass-card text-[#00D4FF] border border-[rgba(0,212,255,0.2)]">MAX</button>
                  </div>
                </div>
              </div>
              {amount && (
                <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} className="mb-5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                  {[['You Send',`${amount} RLO`],['You Receive',`${receiveAmt} RLO`],['Bridge Fee',from.fee],['Est. Time',fromChain==='ETH'?'~3-5 min':'~1-2 min'],['Security','Multi-Sig Validated']].map(([l,v]) => (
                    <div key={l} className="flex justify-between text-sm"><span className="text-white/40">{l}</span><span className="font-mono text-white/80">{v}</span></div>
                  ))}
                </motion.div>
              )}
              <button onClick={handleBridge} disabled={!amount||status!=='idle'} className="w-full btn-primary py-4 rounded-xl font-display font-semibold text-base">
                {status !== 'idle' ? <span className="flex items-center justify-center gap-2"><Loader size={18} className="animate-spin"/>Processing...</span> : `Bridge ${fromChain} → ${toChain}`}
              </button>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-6">
            {status !== 'idle' && (
              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="glass-card rounded-2xl p-6 border border-[rgba(0,212,255,0.15)]">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-display font-semibold">Transaction Status</h3>
                  {status === 'complete' && <CheckCircle size={20} className="text-[#06FFA5]" />}
                </div>
                <div className="space-y-4">
                  {steps.map((step, i) => {
                    const done = curStep > i || status === 'complete'
                    const active = steps[curStep]?.key === step.key && status !== 'complete'
                    return (
                      <div key={step.key} className="flex items-start gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${done?'bg-[#06FFA5]':active?'border-2 border-[#00D4FF]':'border border-white/20'}`}>
                          {done && <CheckCircle size={14} className="text-black"/>}
                          {active && <div className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse"/>}
                        </div>
                        <div><div className={`text-sm font-medium ${done||active?'text-white':'text-white/30'}`}>{step.label}</div><div className="text-xs text-white/30 mt-0.5">{step.desc}</div></div>
                      </div>
                    )
                  })}
                </div>
                {txHash && <div className="mt-4 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div className="text-xs text-white/40 mb-1 font-mono">TX HASH</div><div className="text-xs font-mono text-[#00D4FF] break-all">{txHash.slice(0,30)}...</div></div>}
              </motion.div>
            )}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display font-semibold text-sm mb-4 text-white/60 uppercase tracking-widest">Supported Chains</h3>
              <div className="space-y-3">
                {chains.map(chain => (
                  <div key={chain.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3"><span className="text-xl">{chain.icon}</span><div><div className="text-sm font-medium">{chain.name}</div><div className="text-xs text-white/30 font-mono">{chain.id}</div></div></div>
                    <div className="text-right"><div className="text-xs text-white/40">Bridge Fee</div><div className="text-sm font-mono" style={{color:chain.color}}>{chain.fee}</div></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 border border-[rgba(6,255,165,0.1)]">
              <div className="flex items-center gap-2 mb-3"><Shield size={16} className="text-[#06FFA5]"/><span className="text-sm font-display font-semibold text-[#06FFA5]">Bridge Security</span></div>
              <ul className="space-y-2">{['5-of-7 Multi-Sig validation','Audited by CertiK','Real-time monitoring','$5M insurance coverage'].map(item => (<li key={item} className="flex items-center gap-2 text-xs text-white/40"><div className="w-1 h-1 rounded-full bg-[#06FFA5]"/>{item}</li>))}</ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
