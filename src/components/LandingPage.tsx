import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Trash2, 
  ShieldCheck, 
  TruckIcon, 
  MessageSquare, 
  MapIcon, 
  Activity,
  Zap,
  Globe
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden font-sans select-none">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Trash2 className="w-6 h-6 text-white" />
          </div>
          <span className="font-display text-2xl tracking-tighter uppercase italic">CityWide Pro</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Intelligence</a>
          <a href="#modules" className="hover:text-white transition-colors">Modules</a>
          <a href="#network" className="hover:text-white transition-colors">Network</a>
        </div>
        <Link 
          to="/analytics" 
          className="bg-white text-black px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all transform active:scale-95"
        >
          Launch Console
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-6">
              <Zap className="w-3 h-3" />
              <span>Next-Gen Urban Telemetry</span>
            </div>
            
            <h1 className="font-display text-[15vw] lg:text-[100px] leading-[0.85] uppercase italic mb-8 -ml-1">
              Urban<br />
              <span className="text-transparent border-t-2 border-slate-800 pt-4" style={{ WebkitTextStroke: '1px white' }}>Intelligence</span><br />
              Synthesized.
            </h1>
            
            <p className="text-slate-400 text-lg md:text-xl max-w-md leading-relaxed font-light mb-10">
              The ultimate operating system for modern municipal waste management. IoT monitoring, AI routing, and citizen engagement—all in one place.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/analytics" className="group bg-indigo-600 text-white px-8 py-4 rounded-2xl flex items-center gap-3 transition-all hover:bg-indigo-700 hover:shadow-2xl hover:shadow-indigo-500/20">
                <span className="text-sm font-bold uppercase tracking-widest">Admin Dashboard</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="bg-slate-900 border border-slate-800 text-white px-8 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors">
                Citizen Portal
              </button>
            </div>
          </motion.div>

          {/* Interactive Feature Bubbles */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[500px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent rounded-full blur-[100px]" />
            
            <FeatureBubble 
              icon={MapIcon} 
              label="Fleet Telemetry" 
              pos="top-[10%] left-[20%]" 
              delay={0} 
              rotation={-6}
            />
            <FeatureBubble 
              icon={Activity} 
              label="IoT Smart Bins" 
              pos="top-[40%] right-[10%]" 
              delay={0.1} 
              rotation={4}
            />
            <FeatureBubble 
              icon={ShieldCheck} 
              label="Network Security" 
              pos="bottom-[20%] left-[10%]" 
              delay={0.2} 
              rotation={-2}
            />
            <FeatureBubble 
              icon={Globe} 
              label="Urban Grid v2.4" 
              pos="bottom-[10%] right-[25%]" 
              delay={0.3} 
              rotation={8}
            />
          </motion.div>
        </div>
      </main>

      {/* Stats Ribbon */}
      <div className="border-t border-b border-white/5 bg-white/[0.02] backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
          <StatBox label="Active Nodes" value="12.4k" />
          <StatBox label="Daily Processing" value="850t" />
          <StatBox label="Fleet Efficiency" value="98.2%" />
          <StatBox label="Network Uptime" value="99.9%" />
        </div>
      </div>

      {/* Secondary Hero Section */}
      <section id="modules" className="relative z-10 max-w-7xl mx-auto px-8 py-32 text-center">
        <h2 className="font-display text-5xl md:text-7xl uppercase italic mb-16">
          Architectural <span className="text-indigo-500 italic">Excellence</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <ModuleCard 
            title="Geospatial Mapping" 
            desc="Military-grade coordinate tracking for every asset across your city."
            icon={MapIcon}
          />
          <ModuleCard 
            title="Unified Billing" 
            desc="Automated revenue collection and citizen-tier management."
            icon={Zap}
          />
          <ModuleCard 
            title="Crisis Protocol" 
            desc="Instant alert escalation and automated route reconfiguration."
            icon={ShieldCheck}
          />
        </div>
      </section>

      {/* CTA Section */}
      <footer className="relative z-10 bg-indigo-600 py-32 px-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-4xl mx-auto text-center relative z-20">
          <h3 className="font-display text-6xl md:text-8xl leading-[0.8] uppercase italic mb-10"> Ready to Upgrade Your <span className="text-indigo-200">Urban Operating System?</span></h3>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/analytics" className="bg-white text-black px-12 py-5 rounded-3xl text-sm font-bold uppercase tracking-[0.2em] hover:scale-105 transition-transform">
              Deploy Instantly
            </Link>
            <button className="bg-transparent border-2 border-white/20 text-white px-12 py-5 rounded-3xl text-sm font-bold uppercase tracking-[0.2em] hover:bg-white/10 transition-colors">
              Schedule Audit
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureBubble({ icon: Icon, label, pos, delay, rotation }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.05, rotate: rotation + 2 }}
      className={`absolute ${pos} bg-[#111] border border-white/10 rounded-[2rem] p-6 shadow-2xl backdrop-blur-xl group cursor-pointer z-50`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-white transition-colors">{label}</p>
    </motion.div>
  );
}

function StatBox({ label, value }: { label: string, value: string }) {
  return (
    <div className="p-8 group hover:bg-white/[0.02] transition-colors">
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{label}</p>
      <p className="font-display text-4xl italic group-hover:text-indigo-400 transition-colors">{value}</p>
    </div>
  );
}

function ModuleCard({ title, desc, icon: Icon }: any) {
  return (
    <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-[2.5rem] hover:border-indigo-500/30 transition-all group">
      <div className="w-12 h-12 bg-indigo-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
        <Icon className="w-6 h-6 text-indigo-400 group-hover:text-white" />
      </div>
      <h4 className="font-display text-2xl uppercase italic mb-4">{title}</h4>
      <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium group-hover:text-slate-400 transition-colors">{desc}</p>
      <div className="w-full h-px bg-white/5 mb-6" />
      <button className="text-[10px] font-black uppercase tracking-widest text-indigo-500 group-hover:text-white transition-colors flex items-center gap-2">
        Learn More <ArrowRight className="w-3 h-3" />
      </button>
    </div>
  );
}
