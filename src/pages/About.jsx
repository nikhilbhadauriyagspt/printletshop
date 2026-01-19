import { useEffect } from 'react'
import {
  Target, Globe, Zap, Heart, Award, ArrowRight,
  MoveRight, CheckCircle2, Users, Rocket
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteSettings } from '../contexts/SiteSettingsContext'

export default function About() {
  const { settings } = useSiteSettings()

  useEffect(() => {
    document.title = `Our Story - ${settings.brand_name || 'Modern Workspace'}`
    window.scrollTo(0, 0)
  }, [settings])

  return (
    <div className="bg-white font-sans text-gray-900 overflow-x-hidden selection:bg-brand-orange selection:text-white">
      
      {/* 1. Cinematic Hero - Split Layout */}
      <section className="relative min-h-[90vh] flex flex-col lg:flex-row">
        {/* Left: Text Content */}
        <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center px-8 lg:px-20 py-20 z-10">
          <span className="text-brand-orange font-bold text-xs uppercase tracking-[0.3em] mb-6 block animate-fade-in">
            Est. 2010
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-[0.9] mb-10 animate-slide-up">
            WE BUILD <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-pink-600">
              FUTURE
            </span> <br/>
            WORKSPACES.
          </h1>
          <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-md mb-12 animate-slide-up delay-100">
            We are a collective of engineers, designers, and dreamers dedicated to revolutionizing how the world prints and creates.
          </p>
          <div className="flex items-center gap-4 animate-slide-up delay-200">
            <Link to="/contact" className="px-10 py-4 bg-black text-white rounded-full font-bold uppercase tracking-widest hover:bg-brand-orange transition-all">
              Join Our Journey
            </Link>
            <div className="w-16 h-[1px] bg-gray-200"></div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Scroll</span>
          </div>
        </div>

        {/* Right: Full Bleed Image */}
        <div className="w-full lg:w-1/2 relative h-[50vh] lg:h-auto overflow-hidden">
          <img 
            src="assets/about/aboutus.png" 
            alt="Modern Office" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      </section>

      {/* 2. The Manifesto - Big Typography */}
      <section className="py-32 bg-black text-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-6">
                <Target className="w-5 h-5 text-brand-orange" />
              </span>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Our Manifesto</h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-3xl md:text-5xl font-bold leading-tight">
                "We believe that <span className="text-brand-orange">great tools</span> are invisible. 
                They shouldn't get in your way; they should propel you forward. 
                Our mission is to remove the friction between your idea and its realization."
              </p>
              <div className="mt-12 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 overflow-hidden">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Founder" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Alex Morgan</p>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Founder & CEO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Background Noise */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      </section>

      {/* 3. The "Bento" Grid - Culture & Values */}
      <section className="py-32 bg-[#F9FAFB]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-brand-orange font-bold text-xs uppercase tracking-widest">Why We Exist</span>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mt-4 tracking-tight">Built Different.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            
            {/* Card 1: Large Image */}
            <div className="md:col-span-2 row-span-2 relative rounded-[3rem] overflow-hidden group">
              <img src="assets/about.jpg" alt="Team" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-10">
                <h3 className="text-3xl font-bold text-white mb-2">Human-Centric Design</h3>
                <p className="text-white/80 max-w-md">We put people before pixels. Every product is tested by real humans in real scenarios.</p>
              </div>
            </div>

            {/* Card 2: Stat */}
            <div className="bg-white rounded-[3rem] p-10 flex flex-col justify-center items-center text-center border border-gray-100 hover:shadow-xl transition-all">
              <Globe className="w-12 h-12 text-blue-500 mb-6" />
              <div className="text-5xl font-black text-gray-900 mb-2">12+</div>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Countries Served</p>
            </div>

            {/* Card 3: Value */}
            <div className="bg-brand-orange text-white rounded-[3rem] p-10 flex flex-col justify-between hover:scale-105 transition-transform duration-500">
              <Zap className="w-12 h-12 text-white/80" />
              <div>
                <h3 className="text-2xl font-bold mb-2">Speed Matters</h3>
                <p className="text-white/80 text-sm leading-relaxed">In a fast world, we ensure your workflow never lags behind.</p>
              </div>
            </div>

            {/* Card 4: Minimal Text */}
            <div className="bg-[#111] text-white rounded-[3rem] p-10 flex flex-col justify-center border border-gray-100">
              <Award className="w-12 h-12 text-yellow-400 mb-6" />
              <h3 className="text-xl font-bold mb-2">Award Winning</h3>
              <p className="text-gray-400 text-sm">Recognized by TechWeekly 2024.</p>
            </div>

            {/* Card 5: Image */}
            <div className="md:col-span-2 relative rounded-[3rem] overflow-hidden group">
              <img src="assets/about/aboutside.png" alt="Innovation" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              <div className="absolute bottom-10 left-10">
                <span className="px-4 py-2 bg-white rounded-full text-xs font-bold uppercase tracking-widest text-black">Innovation Lab</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Timeline - Horizontal Scroll Concept */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 mb-16">
          <h2 className="text-4xl font-black text-gray-900">Our Timeline</h2>
        </div>
        
        <div className="flex gap-8 px-6 lg:px-20 overflow-x-auto pb-12 no-scrollbar snap-x">
          {[
            { year: '2010', title: 'The Spark', desc: 'Founded in a small garage in Seattle.' },
            { year: '2012', title: 'First Product', desc: 'Launched the Series-X Printer.' },
            { year: '2015', title: 'Going Global', desc: 'Opened offices in London and Tokyo.' },
            { year: '2018', title: 'Sustainability', desc: 'Reached 100% recyclable packaging.' },
            { year: '2021', title: 'Tech Giant', desc: 'Served over 100,000 businesses.' },
            { year: '2024', title: 'Future Vision', desc: 'Integrating AI into print workflows.' },
          ].map((item, i) => (
            <div key={i} className="min-w-[300px] snap-center">
              <div className="text-6xl font-black text-gray-100 mb-6">{item.year}</div>
              <div className="h-[2px] w-full bg-gray-100 mb-6 relative">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-3 h-3 rounded-full bg-brand-orange"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}