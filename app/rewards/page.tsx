'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Gift, Flame, Trophy, CheckCircle } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import { useAppStore } from '../../store'

const leaderboard = [
  { rank:1, user:'0x4F2a...9b3C', xp:48520, level:38, streak:45, tier:'platinum' },
  { rank:2, user:'0x8E1c...2dA7', xp:42180, level:35, streak:38, tier:'platinum' },
  { rank:3, user:'0x3B9f...7eC1', xp:38750, level:32, streak:32, tier:'gold' },
  { rank:4, user:'0x9D4a...5fB2', xp:31240, level:28, streak:25, tier:'gold' },
  { rank:5, user:'0x1A7e...3cD8', xp:27800, level:24, streak:18, tier:'silver' },
  { rank:6, user:'YOU', xp:4750, level:12, streak:7, tier:'gold', isUser:true },
]
const tierColors: Record<string,string> = { bronze:'#CD7F32', silver:'#C0C0C0', gold:'#FFD700', platinum:'#00D4FF' }

const dailyRewards = [
  {day:1,reward:'50 RLO',claimed:true},{day:2,reward:'75 RLO',claimed:true},{day:3,reward:'100 RLO',claimed:true},
  {day:4,reward:'150 RLO',claimed:true},{day:5,reward:'200 RLO',claimed:true},{day:6,reward:'250 RLO',claimed:true},
  {day:7,reward:'500 RLO 💎',claimed:false},
]

export default function RewardsPage() {
  const { user, claimDailyReward } = useAppStore()
  const [claimed, setClaimed] = useState(false)
  const [claiming, setClaiming] = useState(false)
  const xpProgress = (user.xp % 500) / 500 * 100
  const rewardHistory = [
    {type:'Daily Streak',amount:'+250 RLO',xp:'+200 XP',date:'2025-03-17',icon:'🔥'},
    {type:'Staking Reward',amount:'+42.36 RLO',xp:'+50 XP',date:'2025-03-17',icon:'⚡'},
    {type:'Referral Bonus',amount:'+1,000 RLO',xp:'+500 XP',date:'2025-03-16',icon:'👥'},
    {type:'Daily Streak',amount:'+200 RLO',xp:'+200 XP',date:'2025-03-16',icon:'🔥'},
  ]

  const handleClaim = async () => {
    if (claimed) return
    setClaiming(true)
    await new Promise(r => setTimeout(r, 1500))
    claimDailyReward()
    setClaiming(false)
    setClaimed(true)
  }

  return (
    <div className="min-h-screen bg-[#060608] grid-bg">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-[#FF9500] opacity-[0.03] blur-[100px]" />
      </div>
      <Navbar />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-10">
          <span className="section-tag mb-2">Reward System</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-3 mt-2">Earn While You <span className="neon-text">Hold</span></h1>
          <p className="text-white/40 text-lg">Daily rewards, streak bonuses, and VIP multipliers.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* User Level */}
            <div className="glass-card rounded-2xl p-6 border border-[rgba(255,215,0,0.15)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{background:`${tierColors[user.vipTier]}15`,border:`1px solid ${tierColors[user.vipTier]}30`}}>
                  {user.vipTier==='platinum'?'💎':user.vipTier==='gold'?'🥇':user.vipTier==='silver'?'🥈':'🥉'}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-display font-extrabold text-2xl">Level {user.level}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-mono uppercase" style={{background:`${tierColors[user.vipTier]}20`,color:tierColors[user.vipTier],border:`1px solid ${tierColors[user.vipTier]}40`}}>{user.vipTier}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2"><Flame size={14} className="text-orange-400"/><span className="text-sm text-white/60">{user.streak} day streak</span></div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-white/[0.05] rounded-full overflow-hidden">
                      <motion.div initial={{width:0}} animate={{width:`${xpProgress}%`}} transition={{duration:1}} className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#7C3AED]"/>
                    </div>
                    <span className="text-xs font-mono text-white/40">{user.xp % 500}/500 XP</span>
                  </div>
                </div>
                <div className="text-right"><div className="text-3xl font-display font-extrabold neon-text">{user.xp.toLocaleString()}</div><div className="text-xs text-white/40">Total XP</div></div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[{label:'Daily Reward',value:'85 RLO',icon:'🎁'},{label:'VIP Multiplier',value:'2x',icon:'⭐'},{label:'Streak Bonus',value:'+40%',icon:'🔥'}].map(({label,value,icon}) => (
                  <div key={label} className="glass-card rounded-xl p-3 text-center"><div className="text-lg mb-1">{icon}</div><div className="font-display font-bold text-sm neon-text">{value}</div><div className="text-xs text-white/40 mt-0.5">{label}</div></div>
                ))}
              </div>
            </div>
            {/* Daily Streak */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display font-semibold text-lg">Daily Streak Rewards</h3>
                <span className="text-xs text-white/40 font-mono">Resets in 18:42:15</span>
              </div>
              <div className="grid grid-cols-7 gap-2 mb-6">
                {dailyRewards.map(({day,reward,claimed:dc}) => {
                  const isToday = day === user.streak + 1
                  return (
                    <div key={day} className={`relative p-3 rounded-xl text-center border transition-all ${dc?'bg-[rgba(6,255,165,0.05)] border-[rgba(6,255,165,0.2)]':isToday?'bg-[rgba(0,212,255,0.08)] border-[rgba(0,212,255,0.3)] glow-blue':'glass-card border-white/[0.06] opacity-50'}`}>
                      {dc && <CheckCircle size={12} className="absolute top-1 right-1 text-[#06FFA5]"/>}
                      <div className="text-xs text-white/40 mb-1">Day {day}</div>
                      <div className="text-xs font-bold" style={{color:dc?'#06FFA5':isToday?'#00D4FF':undefined}}>{reward.split(' ')[0]}</div>
                    </div>
                  )
                })}
              </div>
              <button onClick={handleClaim} disabled={claimed||claiming} className={`w-full py-4 rounded-xl font-display font-semibold text-base transition-all ${claimed?'glass-card text-[#06FFA5] border border-[rgba(6,255,165,0.3)]':'btn-primary'} disabled:opacity-60 disabled:cursor-not-allowed`}>
                {claiming ? <span className="flex items-center justify-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Claiming...</span>
                  : claimed ? <span className="flex items-center justify-center gap-2"><CheckCircle size={18}/>Claimed Today!</span>
                  : `Claim Day ${user.streak + 1} Reward`}
              </button>
            </div>
            {/* History */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display font-semibold text-lg mb-5">Reward History</h3>
              <div className="space-y-3">
                {rewardHistory.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 border-b border-white/[0.04] last:border-0">
                    <div className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-lg">{item.icon}</div>
                    <div className="flex-1"><div className="text-sm font-medium">{item.type}</div><div className="text-xs text-white/30 font-mono">{item.date}</div></div>
                    <div className="text-right"><div className="text-sm font-mono text-[#06FFA5]">{item.amount}</div><div className="text-xs text-white/40">{item.xp}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Leaderboard */}
          <div>
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-5"><Trophy size={18} className="text-[#FFD700]"/><h3 className="font-display font-semibold">Leaderboard</h3></div>
              <div className="space-y-2">
                {leaderboard.map((entry, i) => (
                  <motion.div key={entry.rank} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}} className={`p-3 rounded-xl border transition-colors ${entry.isUser?'bg-[rgba(0,212,255,0.08)] border-[rgba(0,212,255,0.25)]':'glass-card border-white/[0.04]'}`}>
                    <div className="flex items-center gap-2">
                      <div className={`text-sm font-display font-bold w-6 text-center ${entry.rank===1?'text-[#FFD700]':entry.rank===2?'text-[#C0C0C0]':entry.rank===3?'text-[#CD7F32]':'text-white/30'}`}>
                        {entry.rank===1?'👑':entry.rank===2?'🥈':entry.rank===3?'🥉':`#${entry.rank}`}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-xs font-mono truncate ${entry.isUser?'text-[#00D4FF] font-bold':'text-white/70'}`}>{entry.user}</div>
                        <div className="flex items-center gap-1 mt-0.5"><Flame size={10} className="text-orange-400"/><span className="text-xs text-white/30">{entry.streak}d</span></div>
                      </div>
                      <div className="text-right"><div className="text-xs font-mono text-[#FFD700]">{entry.xp.toLocaleString()}</div><div className="text-xs text-white/30">XP</div></div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-5 pt-5 border-t border-white/[0.06] text-center">
                <div className="text-xs text-white/30">Leaderboard resets in</div>
                <div className="text-lg font-mono font-bold neon-text mt-1">06:14:22</div>
                <div className="text-xs text-white/30 mt-1">Top 10 share 10,000 RLO prize</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
