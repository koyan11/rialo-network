'use client'
import Navbar from'../../components/layout/Navbar'
import Footer from'../../components/layout/Footer'
import Link from'next/link'
export default function Page(){return(
<div className="min-h-screen bg-[#060608] grid-bg">
<Navbar/>
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center">
<div className="text-7xl mb-6">🧠</div>
<h1 className="font-display font-extrabold text-5xl mb-4 neon-text capitalize">ai-prediction</h1>
<p className="text-white/40 text-lg mb-10 max-w-xl mx-auto">This feature is part of Rialo Network. Full implementation coming soon.</p>
<div className="flex gap-4 justify-center flex-wrap">
<Link href="/"><button className="btn-primary px-8 py-4 rounded-xl font-display font-semibold">← Back Home</button></Link>
<Link href="/staking"><button className="btn-glass px-8 py-4 rounded-xl font-display font-semibold">Go to Staking</button></Link>
</div>
</div>
<Footer/>
</div>
)}
