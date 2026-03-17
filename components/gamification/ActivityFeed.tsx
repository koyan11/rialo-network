'use client'
import{useEffect,useState}from'react'
import{motion,AnimatePresence}from'framer-motion'
import{Zap,ArrowLeftRight,Globe,Gift,Brain}from'lucide-react'
type AT='stake'|'swap'|'bridge'|'reward'|'prediction'
interface Activity{id:string;type:AT;description:string;amount?:string;user:string;time:string}
const cfg={stake:{icon:Zap,color:'#00D4FF',bg:'rgba(0,212,255,0.1)'},swap:{icon:ArrowLeftRight,color:'#7C3AED',bg:'rgba(124,58,237,0.1)'},bridge:{icon:Globe,color:'#06FFA5',bg:'rgba(6,255,165,0.1)'},reward:{icon:Gift,color:'#FF9500',bg:'rgba(255,149,0,0.1)'},prediction:{icon:Brain,color:'#FF0080',bg:'rgba(255,0,128,0.1)'}}
const pool:Omit<Activity,'id'|'time'>[]=[
{type:'stake',description:'Staked 5,000 RLO',amount:'+4.2 RLO/day',user:'0x4F2a...9b3C'},
{type:'swap',description:'Swapped 1,200 RLO → USDT',amount:'$101.64',user:'0x8E1c...2dA7'},
{type:'reward',description:'Claimed streak reward',amount:'+450 XP',user:'0x3B9f...7eC1'},
{type:'prediction',description:'BTC prediction +4.2%',amount:'87% conf.',user:'0x9D4a...5fB2'},
{type:'bridge',description:'Bridged 10,000 RLO ETH→BSC',amount:'10,000 RLO',user:'0x1A7e...3cD8'},
{type:'stake',description:'Staked 2,500 RLO 90-day',amount:'+34.5% APY',user:'0x7C9b...4eF5'},
]
export default function ActivityFeed(){
const[activities,setActivities]=useState<Activity[]>(()=>pool.slice(0,5).map((a,i)=>({...a,id:`i${i}`,time:`${(i+1)*30}s ago`})))
useEffect(()=>{const t=setInterval(()=>{const r=pool[Math.floor(Math.random()*pool.length)];setActivities(p=>[{...r,id:Math.random().toString(36).substr(2,9),time:'just now'},...p.slice(0,7)])},3000);return()=>clearInterval(t)},[])
return(
<div className="glass-card rounded-2xl p-6 border border-white/[0.06]">
<div className="flex items-center justify-between mb-5">
<h3 className="font-display font-semibold text-sm text-white/60 uppercase tracking-widest">Live Activity</h3>
<div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#06FFA5] animate-pulse"/><span className="text-xs font-mono text-[#06FFA5]">LIVE</span></div>
</div>
<div className="space-y-3 max-h-80 overflow-hidden">
<AnimatePresence mode="popLayout">
{activities.map(a=>{const c=cfg[a.type];const Icon=c.icon;return(
<motion.div key={a.id} initial={{opacity:0,x:-20,height:0}} animate={{opacity:1,x:0,height:'auto'}} exit={{opacity:0,x:20,height:0}} transition={{duration:0.3}} className="flex items-center gap-3 py-2">
<div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{background:c.bg}}><Icon size={14} style={{color:c.color}}/></div>
<div className="flex-1 min-w-0"><div className="text-sm text-white/80 truncate">{a.description}</div><div className="text-xs text-white/30 font-mono">{a.user} · {a.time}</div></div>
{a.amount&&<div className="text-xs font-mono flex-shrink-0" style={{color:c.color}}>{a.amount}</div>}
</motion.div>
)})}
</AnimatePresence>
</div>
</div>
)
}
