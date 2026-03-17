'use client'
import{useEffect,useRef,useState}from'react'
import Link from'next/link'
import{motion}from'framer-motion'
import{ArrowRight,Shield,Lock,Globe,ChevronDown,TrendingUp}from'lucide-react'
import{LineChart,Line,ResponsiveContainer}from'recharts'
import Navbar from'@/components/layout/Navbar'
import Footer from'@/components/layout/Footer'
import ActivityFeed from'@/components/gamification/ActivityFeed'
const pd=Array.from({length:30},(_,i)=>({t:i,p:0.065+Math.sin(i*0.3)*0.01+(i*0.0008)+Math.random()*0.005}))
function CountUp({end,prefix='',suffix=''}:{end:number;prefix?:string;suffix?:string}){
const[count,setCount]=useState(0);const[started,setStarted]=useState(false);const ref=useRef<HTMLSpanElement>(null)
useEffect(()=>{const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting&&!started)setStarted(true)},{threshold:0.1});if(ref.current)obs.observe(ref.current);return()=>obs.disconnect()},[started])
useEffect(()=>{if(!started)return;const step=end/(2*60);let cur=0;const t=setInterval(()=>{cur+=step;if(cur>=end){setCount(end);clearInterval(t)}else setCount(Math.floor(cur))},1000/60);return()=>clearInterval(t)},[started,end])
return<span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>
}
const features=[
{icon:'⚡',title:'Intelligent Staking',desc:'Stake RLO with AI-optimized yield. Dynamic APY up to 34.5%.',href:'/staking',color:'#00D4FF',stat:'34.5% APY'},
{icon:'🔄',title:'DEX Swap',desc:'Trade RLO pairs with minimal slippage and smart routing.',href:'/swap',color:'#7C3AED',stat:'0.1% Fee'},
{icon:'🌉',title:'Cross-Chain Bridge',desc:'Move assets across ETH, BSC, and Polygon in minutes.',href:'/bridge',color:'#06FFA5',stat:'< 3 min'},
{icon:'🧠',title:'AI Predictions',desc:'Institutional-grade market intelligence with 87%+ accuracy.',href:'/ai-prediction',color:'#FF0080',stat:'87% Accuracy'},
]
export default function HomePage(){return(
<div className="min-h-screen bg-[#060608] grid-bg relative">
<div className="fixed inset-0 overflow-hidden pointer-events-none">
<div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#00D4FF] opacity-[0.04] blur-[100px]"/>
<div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-[#7C3AED] opacity-[0.06] blur-[120px]"/>
</div>
<Navbar/>
<section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
<div className="relative z-10 text-center max-w-5xl mx-auto">
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-[rgba(0,212,255,0.2)] mb-8">
<div className="w-2 h-2 rounded-full bg-[#06FFA5] animate-pulse"/>
<span className="text-xs font-mono text-[#00D4FF] tracking-widest uppercase">Decentralized Intelligence Protocol — Now Live</span>
</motion.div>
<motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.1}} className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl leading-[0.9] mb-6">
<span className="neon-text">The Future</span><br/><span className="text-white">of DeFi is</span><br/><span className="neon-text-cyan">Intelligent</span>
</motion.h1>
<motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.2}} className="text-lg text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
Rialo Network combines AI-powered predictions with DeFi primitives. Stake, swap, bridge, and earn — all powered by RLO.
</motion.p>
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.3}} className="flex flex-col sm:flex-row items-center justify-center gap-4">
<Link href="/staking"><button className="btn-primary px-8 py-4 rounded-xl text-base font-display font-semibold flex items-center gap-2">Start Earning<ArrowRight size={18}/></button></Link>
<Link href="/whitepaper"><button className="btn-glass px-8 py-4 rounded-xl text-base font-display font-semibold">Read Whitepaper</button></Link>
</motion.div>
<motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}} className="flex items-center justify-center gap-6 mt-10 flex-wrap">
{[{icon:Shield,label:'Audited'},{icon:Lock,label:'Non-Custodial'},{icon:Globe,label:'Multi-Chain'}].map(({icon:Icon,label})=>(<div key={label} className="flex items-center gap-1.5 text-white/30 text-xs"><Icon size={13} className="text-[#00D4FF]"/><span>{label}</span></div>))}
</motion.div>
</div>
<motion.div initial={{opacity:0,x:50}} animate={{opacity:1,x:0}} transition={{duration:0.8,delay:0.4}} className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block w-72 glass-card rounded-2xl p-5 border border-[rgba(0,212,255,0.1)]">
<div className="flex items-center justify-between mb-3"><div><div className="text-xs text-white/40 font-mono">RLO / USDT</div><div className="text-2xl font-display font-bold neon-text">$0.0847</div></div><div className="badge-verified px-2 py-1 rounded-full text-xs flex items-center gap-1"><TrendingUp size={10}/>+3.2%</div></div>
<div className="h-20"><ResponsiveContainer width="100%" height="100%"><LineChart data={pd}><Line type="monotone" dataKey="p" stroke="#00D4FF" strokeWidth={2} dot={false}/></LineChart></ResponsiveContainer></div>
<div className="mt-3 grid grid-cols-2 gap-2">
<div className="glass-card rounded-lg p-2"><div className="text-xs text-white/30">24h Vol</div><div className="text-sm font-mono font-bold">$4.2M</div></div>
<div className="glass-card rounded-lg p-2"><div className="text-xs text-white/30">Mkt Cap</div><div className="text-sm font-mono font-bold">$84.7M</div></div>
</div>
</motion.div>
<motion.div animate={{y:[0,8,0]}} transition={{duration:2,repeat:Infinity}} className="absolute bottom-10 left-1/2 -translate-x-1/2"><ChevronDown className="text-white/20" size={24}/></motion.div>
</section>
<section className="relative z-10 py-16 px-4">
<div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
{[{label:'Total Value Locked',end:48200000,prefix:'$'},{label:'Active Stakers',end:12847,suffix:'+'},{label:'RLO Staked',end:1000000,suffix:' RLO'},{label:'AI Predictions',end:95430,suffix:'+'}].map(({label,end,prefix,suffix},i)=>(
<motion.div key={label} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} transition={{delay:i*0.1}} viewport={{once:true}} className="glass-card rounded-2xl p-6 text-center border border-white/[0.06] hover:border-[rgba(0,212,255,0.2)] transition-colors">
<div className="text-3xl font-display font-extrabold neon-text mb-1"><CountUp end={end} prefix={prefix||''} suffix={suffix||''}/></div>
<div className="text-xs text-white/40 font-mono uppercase tracking-wider">{label}</div>
</motion.div>
))}
</div>
</section>
<section className="relative z-10 py-24 px-4">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
<span className="section-tag mb-3">Core Protocol</span>
<h2 className="font-display font-extrabold text-4xl md:text-5xl mb-4 mt-3">Everything you need,<br/><span className="neon-text">nothing you don&apos;t</span></h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{features.map((f,i)=>(<motion.div key={f.title} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} transition={{delay:i*0.1}} viewport={{once:true}}>
<Link href={f.href}><div className="glass-card rounded-2xl p-8 cursor-pointer group transition-all duration-300 h-full border border-transparent hover:border-white/10">
<div className="flex items-start justify-between mb-6"><div className="text-4xl">{f.icon}</div><div className="text-sm font-mono px-3 py-1 rounded-full" style={{background:`${f.color}15`,color:f.color,border:`1px solid ${f.color}30`}}>{f.stat}</div></div>
<h3 className="font-display font-bold text-xl mb-3 group-hover:text-[#00D4FF] transition-colors">{f.title}</h3>
<p className="text-white/40 text-sm leading-relaxed mb-6">{f.desc}</p>
<div className="flex items-center gap-2 text-sm font-medium" style={{color:f.color}}>Explore<ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/></div>
</div></Link>
</motion.div>))}
</div>
</div>
</section>
<section className="relative z-10 py-16 px-4">
<div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
<div>
<span className="section-tag mb-3">Live Network</span>
<h2 className="font-display font-extrabold text-4xl mb-4 mt-3">Real-time <span className="neon-text">activity</span></h2>
<p className="text-white/40 mb-8 leading-relaxed">Watch thousands of users staking, swapping, and earning every second.</p>
<div className="grid grid-cols-2 gap-4">
{[['24,850+','Transactions/Day'],['$247','Avg Transaction'],['$2.1M/day','Bridge Volume'],['$148K/day','Rewards Paid']].map(([v,l])=>(<div key={l} className="glass-card rounded-xl p-4"><div className="text-lg font-display font-bold neon-text">{v}</div><div className="text-xs text-white/40 mt-1">{l}</div></div>))}
</div>
</div>
<ActivityFeed/>
</div>
</section>
<section className="relative z-10 py-24 px-4">
<div className="max-w-4xl mx-auto text-center">
<div className="glass-card rounded-3xl p-16 border border-[rgba(0,212,255,0.1)] relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,212,255,0.05)] to-[rgba(124,58,237,0.05)]"/>
<div className="relative z-10">
<h2 className="font-display font-extrabold text-4xl md:text-5xl mb-4">Ready to <span className="neon-text">earn smarter?</span></h2>
<p className="text-white/40 mb-8 text-lg">Join 12,847+ users already earning on Rialo Network.</p>
<div className="flex flex-col sm:flex-row gap-4 justify-center">
<Link href="/staking"><button className="btn-primary px-8 py-4 rounded-xl text-base font-display font-semibold">Start Staking Now</button></Link>
<Link href="/learn"><button className="btn-glass px-8 py-4 rounded-xl text-base font-display font-semibold">Learn About RLO</button></Link>
</div>
</div>
</div>
</div>
</section>
<Footer/>
</div>
)}
