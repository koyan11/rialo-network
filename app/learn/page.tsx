'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Search, ArrowRight } from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

const articles = [
  { id:1, category:'Web3 Basics', title:"What is DeFi? A Complete Beginner's Guide", excerpt:'Decentralized Finance is revolutionizing how we interact with money. Learn the fundamentals of DeFi and why it matters.', readTime:'5 min', date:'Mar 15, 2025', tag:'beginner', icon:'🌐' },
  { id:2, category:'Rialo Ecosystem', title:'Understanding the RLO Token: Utility & Value', excerpt:'Deep dive into how the RLO token powers staking, governance, AI access, and cross-chain operations.', readTime:'8 min', date:'Mar 12, 2025', tag:'ecosystem', icon:'⚡', featured:true },
  { id:3, category:'Token Utility', title:'How to Maximize Your Staking Rewards', excerpt:'A strategic guide to optimizing your RLO staking — from tier selection to compounding strategies.', readTime:'6 min', date:'Mar 10, 2025', tag:'tutorial', icon:'📈' },
  { id:4, category:'Web3 Basics', title:'Cross-Chain Bridges Explained', excerpt:"How blockchain bridges work, why they matter for DeFi interoperability, and how Rialo's bridge keeps assets secure.", readTime:'7 min', date:'Mar 8, 2025', tag:'beginner', icon:'🌉' },
  { id:5, category:'Rialo Ecosystem', title:'AI Prediction Engine: How It Works', excerpt:"Inside look at Rialo's AI model — training data, prediction methodology, and how we achieve 87%+ accuracy.", readTime:'10 min', date:'Mar 5, 2025', tag:'advanced', icon:'🧠' },
  { id:6, category:'Token Utility', title:'RLO Governance: Shaping the Protocol', excerpt:'Learn how RLO holders vote on protocol upgrades, fee parameters, and treasury allocation.', readTime:'5 min', date:'Mar 1, 2025', tag:'governance', icon:'🏛️' },
]
const tagColors: Record<string,string> = { beginner:'#06FFA5', ecosystem:'#00D4FF', tutorial:'#FFD700', advanced:'#FF0080', governance:'#7C3AED' }
const categories = ['All','Web3 Basics','Rialo Ecosystem','Token Utility']

export default function LearnPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const filtered = articles.filter(a => {
    const matchCat = activeCategory === 'All' || a.category === activeCategory
    const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchSearch
  })
  const featured = articles.find(a => a.featured)

  return (
    <div className="min-h-screen bg-[#060608] grid-bg">
      <Navbar />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-10">
          <span className="section-tag mb-2">Knowledge Base</span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-3 mt-2">Learn <span className="neon-text">Web3</span></h1>
          <p className="text-white/40 text-lg">From DeFi basics to advanced Rialo ecosystem guides.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"/>
            <input type="text" placeholder="Search articles..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="input-glass w-full pl-11 pr-4 py-3 rounded-xl text-sm"/>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${activeCategory===cat?'bg-[rgba(0,212,255,0.15)] text-[#00D4FF] border border-[rgba(0,212,255,0.3)]':'btn-glass text-white/50'}`}>{cat}</button>
            ))}
          </div>
        </div>
        {/* Featured */}
        {featured && activeCategory==='All' && !searchQuery && (
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mb-10">
            <div className="glass-card rounded-2xl p-8 border border-[rgba(0,212,255,0.15)] bg-gradient-to-br from-[rgba(0,212,255,0.04)] to-[rgba(124,58,237,0.04)] group cursor-pointer">
              <div className="flex items-start gap-6">
                <div className="text-5xl">{featured.icon}</div>
                <div className="flex-1">
                  <div className="text-xs text-white/40 font-mono mb-2 uppercase">{featured.category}</div>
                  <h2 className="font-display font-extrabold text-2xl mb-3 group-hover:text-[#00D4FF] transition-colors">{featured.title}</h2>
                  <p className="text-white/50 leading-relaxed mb-4">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5 text-white/30"><Clock size={13}/>{featured.readTime} read</div>
                    <div className="ml-auto flex items-center gap-1.5 text-[#00D4FF] font-medium">Read Article<ArrowRight size={15} className="group-hover:translate-x-1 transition-transform"/></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.filter(a => !a.featured || activeCategory!=='All' || searchQuery).map((article, i) => (
            <motion.div key={article.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}} className="glass-card rounded-2xl p-6 cursor-pointer group hover:border-[rgba(0,212,255,0.2)] transition-all flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">{article.icon}</div>
                <span className="text-xs px-2.5 py-1 rounded-full font-mono" style={{background:`${tagColors[article.tag]}15`,color:tagColors[article.tag],border:`1px solid ${tagColors[article.tag]}30`}}>{article.tag}</span>
              </div>
              <div className="text-xs text-white/30 mb-2 font-mono">{article.category}</div>
              <h3 className="font-display font-bold text-base mb-3 group-hover:text-[#00D4FF] transition-colors flex-1">{article.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-4 line-clamp-2">{article.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-white/30 pt-4 border-t border-white/[0.06]">
                <div className="flex items-center gap-1"><Clock size={11}/>{article.readTime}</div>
                <div>{article.date}</div>
              </div>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-20"><div className="text-4xl mb-4">🔍</div><div className="text-white/40">No articles found</div></div>}
        <div className="mt-20 glass-card rounded-2xl p-10 text-center border border-[rgba(0,212,255,0.1)]">
          <div className="text-3xl mb-4">📬</div>
          <h3 className="font-display font-extrabold text-2xl mb-3">Stay <span className="neon-text">Updated</span></h3>
          <p className="text-white/40 mb-6">Get weekly insights on DeFi, AI predictions, and Rialo updates.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com" className="input-glass flex-1 px-4 py-3 rounded-xl text-sm"/>
            <button className="btn-primary px-6 py-3 rounded-xl font-display font-semibold text-sm whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
