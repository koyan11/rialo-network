'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, BarChart2, Users, Brain, Gift, TrendingUp, Edit3, Trash2, Plus, RefreshCw } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'

export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [tab, setTab] = useState('overview')
  const [saving, setSaving] = useState(false)
  const [toggles, setToggles] = useState([
    {id:'ai',label:'AI Predictions Active',desc:'Enable daily AI prediction generation',enabled:true},
    {id:'rewards',label:'Daily Rewards',desc:'Allow users to claim daily rewards',enabled:true},
    {id:'bridge',label:'Bridge Active',desc:'Enable cross-chain bridge',enabled:true},
    {id:'staking',label:'Staking Active',desc:'Enable staking deposits',enabled:true},
    {id:'live',label:'Live Price Data',desc:'Use real-time price feeds',enabled:false},
    {id:'maintenance',label:'Maintenance Mode',desc:'Show maintenance page to users',enabled:false},
  ])
  const [rloPrice, setRloPrice] = useState('0.0847')
  const [apy, setApy] = useState('24.5')

  const handleSave = async () => { setSaving(true); await new Promise(r=>setTimeout(r,1200)); setSaving(false) }

  if (!auth) return (
    <div className="min-h-screen bg-[#060608] grid-bg flex items-center justify-center">
      <Navbar />
      <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="glass-card rounded-2xl p-10 w-full max-w-sm border border-white/[0.08] text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] flex items-center justify-center mx-auto mb-6"><Shield size={24} className="text-white"/></div>
        <h2 className="font-display font-extrabold text-2xl mb-2">Admin Panel</h2>
        <p className="text-white/40 text-sm mb-6">Enter admin credentials to continue</p>
        <input type="password" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==='Enter'&&(pw==='rialo2025'?(setAuth(true),setErr('')):(setErr('Wrong password')))} placeholder="Admin password" className="input-glass w-full px-4 py-3 rounded-xl text-sm mb-3"/>
        {err && <div className="text-red-400 text-xs mb-3">{err}</div>}
        <button onClick={() => pw==='rialo2025'?(setAuth(true),setErr('')):(setErr('Wrong password'))} className="w-full btn-primary py-3 rounded-xl font-display font-semibold">Access Admin</button>
        <div className="mt-4 text-xs text-white/20">Hint: rialo2025</div>
      </motion.div>
    </div>
  )

  const tabs = [{id:'overview',label:'Overview',icon:BarChart2},{id:'toggles',label:'Feature Flags',icon:'⚙️'},{id:'token',label:'Token Data',icon:TrendingUp},{id:'predictions',label:'Predictions',icon:Brain},{id:'users',label:'Users',icon:Users},{id:'rewards',label:'Rewards',icon:Gift}]

  return (
    <div className="min-h-screen bg-[#060608] grid-bg">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div><span className="section-tag mb-1">Admin</span><h1 className="font-display font-extrabold text-3xl mt-2">Control Panel</h1></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#06FFA5] animate-pulse"/><span className="text-xs font-mono text-[#06FFA5]">AUTHENTICATED</span></div>
        </div>
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map(({id,label,icon:Icon}) => (
            <button key={id} onClick={() => setTab(id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${tab===id?'bg-[rgba(0,212,255,0.15)] text-[#00D4FF] border border-[rgba(0,212,255,0.3)]':'btn-glass text-white/50'}`}>
              {typeof Icon === 'string' ? <span>{Icon}</span> : <Icon size={14}/>}{label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[['12,847','Total Users','#00D4FF'],['$48.2M','TVL','#06FFA5'],['3,421','Daily Active','#7C3AED'],['95,430','Predictions','#FF0080']].map(([v,l,c]) => (
                <div key={l as string} className="glass-card rounded-2xl p-5"><div className="text-2xl font-display font-extrabold mb-1" style={{color:c as string}}>{v}</div><div className="text-xs text-white/40">{l}</div></div>
              ))}
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[['New staking deposit','0x4F2a...9b3C','5,000 RLO','2 min ago'],['Bridge transaction','0x8E1c...2dA7','10,000 RLO','5 min ago'],['Daily reward claimed','0x3B9f...7eC1','50 RLO','8 min ago'],['Swap executed','0x9D4a...5fB2','1,200 RLO','12 min ago']].map(([action,user,amount,time]) => (
                  <div key={action as string} className="flex items-center gap-3 py-2 border-b border-white/[0.04] last:border-0">
                    <div className="w-2 h-2 rounded-full bg-[#00D4FF]"/>
                    <div className="flex-1 text-sm text-white/70">{action}</div>
                    <div className="text-xs font-mono text-white/40">{user}</div>
                    <div className="text-xs font-mono text-[#06FFA5]">{amount}</div>
                    <div className="text-xs text-white/30">{time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'toggles' && (
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display font-semibold mb-2">Feature Flags</h3>
            <p className="text-white/40 text-sm mb-6">Toggle real/fake data and enable/disable features platform-wide.</p>
            <div className="space-y-4">
              {toggles.map(t => (
                <div key={t.id} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div><div className="font-medium text-sm">{t.label}</div><div className="text-xs text-white/40 mt-0.5">{t.desc}</div></div>
                  <button onClick={() => setToggles(p => p.map(x => x.id===t.id?{...x,enabled:!x.enabled}:x))} className={`relative w-12 h-6 rounded-full transition-all duration-300 ${t.enabled?'bg-[#06FFA5]':'bg-white/10'}`}>
                    <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all duration-300 ${t.enabled?'left-6':'left-0.5'}`}/>
                  </button>
                </div>
              ))}
            </div>
            <button onClick={handleSave} className="mt-6 btn-primary px-6 py-3 rounded-xl font-display font-semibold text-sm flex items-center gap-2">
              {saving?<><RefreshCw size={14} className="animate-spin"/>Saving...</>:'Save Changes'}
            </button>
          </div>
        )}

        {tab === 'token' && (
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display font-semibold mb-5">Token Parameters</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {[{label:'RLO Price (USD)',value:rloPrice,set:setRloPrice,pre:'$'},{label:'Default APY (%)',value:apy,set:setApy,suf:'%'}].map(({label,value,set,pre,suf}) => (
                <div key={label}><label className="text-xs text-white/40 font-mono block mb-2">{label}</label>
                <div className="relative">{pre&&<span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">{pre}</span>}
                <input type="text" value={value} onChange={e=>set(e.target.value)} className={`input-glass w-full py-3 rounded-xl text-sm font-mono ${pre?'pl-7 pr-4':'px-4'}`}/></div></div>
              ))}
            </div>
            <button onClick={handleSave} className="mt-5 btn-primary px-6 py-3 rounded-xl font-display font-semibold text-sm">
              {saving?'Saving...':'Update Token Data'}
            </button>
          </div>
        )}

        {tab === 'predictions' && (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-semibold">Manage Predictions</h3>
              <button className="flex items-center gap-2 btn-primary px-4 py-2 rounded-lg text-sm font-semibold"><Plus size={14}/>Add</button>
            </div>
            <div className="space-y-3">
              {[{pair:'BTC/USDT',pred:'BULLISH',conf:87,target:'$71,200'},{pair:'ETH/USDT',pred:'NEUTRAL',conf:64,target:'$2,920'},{pair:'RLO/USDT',pred:'BULLISH',conf:92,target:'$0.0952'}].map(p => (
                <div key={p.pair} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="font-mono font-bold text-sm w-24">{p.pair}</div>
                  <div className={`text-xs px-2 py-1 rounded font-mono ${p.pred==='BULLISH'?'text-[#06FFA5] bg-[rgba(6,255,165,0.1)]':p.pred==='BEARISH'?'text-red-400 bg-[rgba(255,80,80,0.1)]':'text-orange-400 bg-[rgba(255,149,0,0.1)]'}`}>{p.pred}</div>
                  <div className="flex-1 text-sm text-white/50">{p.conf}% confidence · Target: {p.target}</div>
                  <div className="flex items-center gap-2"><button className="p-1.5 btn-glass rounded-lg"><Edit3 size={13}/></button><button className="p-1.5 rounded-lg bg-[rgba(255,80,80,0.1)] text-red-400"><Trash2 size={13}/></button></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5"><h3 className="font-display font-semibold">User Management</h3><div className="text-sm text-white/40">12,847 total</div></div>
            <div className="space-y-3">
              {[['0x4F2a...9b3C',38,'50,000 RLO','Platinum','2025-01-10'],['0x8E1c...2dA7',35,'38,000 RLO','Platinum','2025-01-12'],['0x3B9f...7eC1',32,'22,000 RLO','Gold','2025-01-15'],['0x9D4a...5fB2',28,'15,000 RLO','Gold','2025-01-20']].map(([addr,lv,staked,tier,joined]) => (
                <div key={addr as string} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="font-mono text-sm text-[#00D4FF]">{addr}</div>
                  <div className="text-xs text-white/40">Lv.{lv}</div>
                  <div className="flex-1 text-xs text-white/50">{staked}</div>
                  <div className="text-xs font-mono text-[#FFD700]">{tier}</div>
                  <div className="text-xs text-white/30">{joined}</div>
                  <button className="p-1.5 btn-glass rounded-lg"><Edit3 size={12}/></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'rewards' && (
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display font-semibold mb-5">Reward Configuration</h3>
            <div className="grid md:grid-cols-2 gap-5">
              {[['Day 1 Reward (RLO)','50'],['Day 7 Reward (RLO)','500'],['Streak Bonus (%)','40'],['VIP Multiplier Gold','2x'],['Referral Bonus (RLO)','1000'],['Leaderboard Prize','10000']].map(([label,value]) => (
                <div key={label as string}><label className="text-xs text-white/40 font-mono block mb-2">{label}</label><input defaultValue={value as string} className="input-glass w-full px-4 py-3 rounded-xl text-sm font-mono"/></div>
              ))}
            </div>
            <button onClick={handleSave} className="mt-5 btn-primary px-6 py-3 rounded-xl font-display font-semibold text-sm">{saving?'Saving...':'Save Config'}</button>
          </div>
        )}
      </div>
    </div>
  )
}
