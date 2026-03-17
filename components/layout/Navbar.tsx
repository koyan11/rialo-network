'use client'
import{useState,useEffect}from'react'
import Link from'next/link'
import{usePathname}from'next/navigation'
import{motion,AnimatePresence}from'framer-motion'
import{Zap,ChevronDown,Wallet,Menu,X,TrendingUp}from'lucide-react'
import{useAppStore}from'../../store'
const navLinks=[{href:'/staking',label:'Staking',icon:'⚡'},{href:'/swap',label:'Swap',icon:'🔄'},{href:'/bridge',label:'Bridge',icon:'🌉'},{href:'/rewards',label:'Rewards',icon:'🎁'},{href:'/learn',label:'Learn',icon:'📚'}]
const networks=['ETH','BSC','MATIC'] as const
const nc:Record<string,string>={ETH:'#627EEA',BSC:'#F3BA2F',MATIC:'#8247E5'}
export default function Navbar(){
const pathname=usePathname()
const[scrolled,setScrolled]=useState(false)
const[mobileOpen,setMobileOpen]=useState(false)
const[networkOpen,setNetworkOpen]=useState(false)
const{user,network,connectWallet,setNetwork}=useAppStore()
useEffect(()=>{const h=()=>setScrolled(window.scrollY>20);window.addEventListener('scroll',h);return()=>window.removeEventListener('scroll',h)},[])
const handleConnect=()=>connectWallet('0x'+Math.random().toString(16).substr(2,40))
const shortAddr=user.address?`${user.address.slice(0,6)}...${user.address.slice(-4)}`:null
return(
<motion.nav initial={{y:-100}} animate={{y:0}} transition={{duration:0.6}} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled?'bg-[rgba(6,6,8,0.85)] backdrop-blur-xl border-b border-white/[0.06]':'bg-transparent'}`}>
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="flex items-center justify-between h-16">
<Link href="/" className="flex items-center gap-2 group">
<div className="relative w-8 h-8">
<div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] rounded-lg opacity-80 group-hover:opacity-100 transition-opacity"/>
<div className="absolute inset-0 flex items-center justify-center"><Zap size={16} className="text-white fill-white"/></div>
<div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] rounded-lg blur-lg opacity-40"/>
</div>
<div><span className="font-display font-extrabold text-lg tracking-tight neon-text">RIALO</span><span className="text-white/30 text-xs ml-1 font-mono">NETWORK</span></div>
</Link>
<div className="hidden md:flex items-center gap-1">
{navLinks.map((link)=>{const isActive=pathname===link.href||pathname.startsWith(link.href+'/');return(
<Link key={link.href} href={link.href} className={`relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${isActive?'text-white':'text-white/50 hover:text-white'}`}>
{isActive&&<motion.div layoutId="activeTab" className="absolute inset-0 glass-card rounded-lg" initial={false} transition={{type:'spring',stiffness:300,damping:30}}/>}
<span className="relative z-10 flex items-center gap-1.5"><span className="text-xs">{link.icon}</span>{link.label}</span>
</Link>
)})}
</div>
<div className="hidden md:flex items-center gap-3">
<div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[rgba(6,255,165,0.2)] bg-[rgba(6,255,165,0.05)]">
<TrendingUp size={12} className="text-[#06FFA5]"/>
<span className="text-xs font-mono text-[#06FFA5]">RLO $0.0847</span>
<span className="text-xs text-[#06FFA5]/60">+3.2%</span>
</div>
<div className="relative">
<button onClick={()=>setNetworkOpen(!networkOpen)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg btn-glass text-sm">
<div className="w-2 h-2 rounded-full" style={{backgroundColor:nc[network],boxShadow:`0 0 6px ${nc[network]}`}}/>
<span className="font-mono text-xs">{network}</span>
<ChevronDown size={12} className={`transition-transform ${networkOpen?'rotate-180':''}`}/>
</button>
<AnimatePresence>
{networkOpen&&(<motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className="absolute right-0 top-full mt-2 w-32 glass-card rounded-xl p-1 shadow-xl">
{networks.map((net)=>(<button key={net} onClick={()=>{setNetwork(net);setNetworkOpen(false)}} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${network===net?'bg-white/[0.08] text-white':'text-white/50 hover:text-white'}`}><div className="w-2 h-2 rounded-full" style={{backgroundColor:nc[net]}}/><span className="font-mono text-xs">{net}</span></button>))}
</motion.div>)}
</AnimatePresence>
</div>
{user.isConnected?(
<div className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card border border-[rgba(0,212,255,0.2)]">
<div className="w-2 h-2 rounded-full bg-[#06FFA5] animate-pulse"/>
<Wallet size={14} className="text-[#00D4FF]"/>
<span className="text-xs font-mono text-white/80">{shortAddr}</span>
</div>
):(
<button onClick={handleConnect} className="btn-primary px-5 py-2 rounded-lg text-sm font-display font-semibold">Connect Wallet</button>
)}
</div>
<button onClick={()=>setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg btn-glass">{mobileOpen?<X size={20}/>:<Menu size={20}/>}</button>
</div>
</div>
<AnimatePresence>
{mobileOpen&&(<motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="md:hidden border-t border-white/[0.06] bg-[rgba(6,6,8,0.95)] backdrop-blur-xl">
<div className="px-4 py-4 space-y-1">
{navLinks.map((link)=>{const isActive=pathname===link.href;return(<Link key={link.href} href={link.href} onClick={()=>setMobileOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${isActive?'glass-card text-white border border-[rgba(0,212,255,0.2)]':'text-white/50 hover:text-white'}`}><span>{link.icon}</span><span className="font-medium">{link.label}</span></Link>)})}
<div className="pt-3 border-t border-white/[0.06]">
{user.isConnected?(<div className="flex items-center gap-2 px-4 py-3 glass-card rounded-xl"><div className="w-2 h-2 rounded-full bg-[#06FFA5]"/><span className="text-sm font-mono">{shortAddr}</span></div>):(<button onClick={()=>{handleConnect();setMobileOpen(false)}} className="w-full btn-primary px-4 py-3 rounded-xl text-sm font-display font-semibold">Connect Wallet</button>)}
</div>
</div>
</motion.div>)}
</AnimatePresence>
</motion.nav>
)
}
