import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Map as MapIcon, 
  Truck as TruckIcon, 
  LayoutDashboard, 
  Settings, 
  Bell, 
  Search,
  Menu,
  X,
  Trash2,
  Recycle,
  Leaf,
  TriangleAlert,
  User,
  ShieldCheck,
  MessageSquare,
  CreditCard,
  FileText,
  ClipboardList,
  Milestone,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { cn } from './lib/utils';
import type { Stats, Bin, Truck } from './types';
import LandingPage from './components/LandingPage';

// --- Sidebar Configuration ---

const menuGroups = [
  {
    label: "Portals",
    items: [
      { icon: User, label: 'Citizen Portal', path: '/citizen' },
      { icon: TruckIcon, label: 'Driver Terminal', path: '/driver' },
      { icon: ShieldCheck, label: 'Admin Hub', path: '/analytics' },
    ]
  },
  {
    label: "Core Operations",
    items: [
      { icon: LayoutDashboard, label: 'Analytics Hub', path: '/analytics' },
      { icon: MapIcon, label: 'Geospatial', path: '/map' },
      { icon: Activity, label: 'Smart Monitoring', path: '/monitoring' },
    ]
  },
  {
    label: "Management",
    items: [
      { icon: Milestone, label: 'Route Control', path: '/routes' },
      { icon: TruckIcon, label: 'Fleet Nodes', path: '/fleet' },
      { icon: MessageSquare, label: 'Citizen Support', path: '/complaints' },
    ]
  },
  {
    label: "Services",
    items: [
      { icon: CreditCard, label: 'Revenue & Billing', path: '/payments' },
      { icon: ClipboardList, label: 'Waste Requests', path: '/requests' },
      { icon: FileText, label: 'System Reports', path: '/reports' },
    ]
  }
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-20 md:w-64 bg-sleek-slate-900 text-sleek-slate-300 flex flex-col h-screen border-r border-sleek-slate-800 transition-all">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">
          <Trash2 className="w-5 h-5" />
        </div>
        <span className="hidden md:block font-semibold text-lg tracking-tight text-white uppercase">CityWide <span className="text-indigo-400">Pro</span></span>
      </div>
      
      <div className="flex-1 overflow-y-auto px-3 space-y-6 pb-6 scrollbar-hide">
        {menuGroups.map((group) => (
          <div key={group.label} className="space-y-1">
            <p className="hidden md:block px-3 text-[10px] uppercase font-bold tracking-widest text-sleek-slate-500 mb-2 opacity-60">
              {group.label}
            </p>
            {group.items.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition-all group",
                    isActive 
                      ? "bg-indigo-600/10 text-indigo-400" 
                      : "text-sleek-slate-400 hover:bg-sleek-slate-800 hover:text-white"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive ? "text-indigo-400" : "group-hover:scale-110 transition-transform")} />
                  <span className="hidden md:block text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-sleek-slate-800 bg-sleek-slate-900/50">
        <button className="flex items-center gap-3 px-3 py-2 text-sleek-slate-400 hover:text-white transition-colors w-full">
           <Settings className="w-5 h-5" />
           <span className="hidden md:block text-sm font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
};

const Header = ({ title }: { title: string }) => {
  return (
    <header className="h-16 bg-white border-b border-sleek-slate-200 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10 transition-all">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold tracking-tight text-sleek-slate-900">{title}</h1>
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Live Node</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative group hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sleek-slate-400 group-focus-within:text-indigo-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search system logs..." 
            className="bg-sleek-slate-100 border-none rounded-full py-1.5 px-10 text-sm w-64 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all placeholder:text-sleek-slate-400"
          />
        </div>
        <div className="flex items-center gap-2 border-l border-sleek-slate-100 pl-4">
          <button className="relative p-2 text-sleek-slate-400 hover:text-indigo-600 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent-orange rounded-full border-2 border-white" />
          </button>
        </div>
      </div>
    </header>
  );
};

interface StatCardProps {
  label: string;
  value: string | number;
  icon: any;
  trend?: string;
  color: string;
}

function StatCard(props: StatCardProps) {
  const { label, value, icon: Icon, trend, color } = props;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="sleek-card p-5 group transition-all"
    >
      <div className="flex items-start justify-between mb-3">
         <span className="text-[10px] font-bold text-sleek-slate-400 uppercase tracking-wider">{label}</span>
         <div className={cn("p-2 rounded-lg text-white", color)}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <p className="text-2xl font-bold text-sleek-slate-900 tracking-tight">{value}</p>
      {trend && (
        <div className={cn(
          "mt-2 text-xs font-medium flex items-center gap-1",
          trend.startsWith('+') ? "text-emerald-600" : "text-accent-red"
        )}>
          <span className="font-bold underline decoration-2 underline-offset-2">{trend}</span>
          <span className="text-sleek-slate-400 font-normal">vs last cycle</span>
        </div>
      )}
    </motion.div>
  );
}
// --- Screens ---

const DashboardScreen = () => {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(setStats)
      .catch(err => {
        console.error('Fetch error:', err);
        // Fallback or error state
      });
  }, []);

  if (!stats) return <div className="p-10 text-slate-500 font-mono">LOADING SYSTEM DATA...</div>;

  const statsItems = [
    { label: "Total Waste", value: `${(stats.totalWasteCollected / 1000).toFixed(1)}t`, icon: Trash2, trend: "+12.4%", color: "bg-indigo-600" },
    { label: "Recycling Rate", value: `${stats.recyclingRate}%`, icon: Recycle, trend: "+5.2%", color: "bg-emerald-500" },
    { label: "Active Fleet", value: stats.activeTrucks, icon: TruckIcon, color: "bg-slate-700" },
    { label: "Critical Alerts", value: stats.pendingAlerts, icon: TriangleAlert, trend: "-2.1%", color: "bg-accent-red" },
  ];

  return (
    <div className="p-8 space-y-8 h-[calc(100vh-64px)] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsItems.map((item, i) => (
          <StatCard 
            key={i} 
            label={item.label}
            value={item.value}
            icon={item.icon}
            color={item.color}
            trend={item.trend}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 sleek-card overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-sleek-slate-100 flex items-center justify-between bg-sleek-slate-50/50">
            <div>
              <h2 className="text-sm font-semibold text-sleek-slate-800">Operational Throughput</h2>
              <p className="text-[10px] text-sleek-slate-500 uppercase tracking-widest mt-0.5">Real-time tonnage analytics</p>
            </div>
            <button className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100 transition-colors">Export Data</button>
          </div>
          <div className="flex-1 p-8 flex items-end justify-between gap-3 overflow-hidden">
             {[65, 45, 75, 80, 55, 90, 70, 85, 40, 60, 95, 70].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05 }}
                  className="w-full bg-indigo-50 border-t-2 border-indigo-500 rounded-t-lg relative group"
                >
                  <div className="absolute inset-0 bg-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" />
                </motion.div>
             ))}
          </div>
          <div className="px-10 pb-6 flex justify-between text-[10px] font-bold text-sleek-slate-400 uppercase tracking-widest">
             {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => <span key={m}>{m}</span>)}
          </div>
        </div>

        <div className="sleek-card flex flex-col">
          <div className="px-6 py-4 border-b border-sleek-slate-100 bg-sleek-slate-50/50">
             <h2 className="text-sm font-semibold text-sleek-slate-800">Live Incident Log</h2>
          </div>
          <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[400px]">
             {[
               { id: 1, type: 'CRITICAL', msg: 'Bin #104 Overflow detected', time: '2m ago' },
               { id: 2, type: 'WARNING', msg: 'Route #12 Delay (Traffic)', time: '15m ago' },
               { id: 3, type: 'INFO', msg: 'Truck #08 Refuel complete', time: '1h ago' },
               { id: 4, type: 'WARNING', msg: 'Bin #209 Maintenance required', time: '3h ago' },
             ].map(alert => (
               <div key={alert.id} className="p-3 rounded-lg border border-sleek-slate-100 hover:bg-sleek-slate-50 transition-colors group">
                 <div className="flex items-center justify-between mb-1.5">
                   <span className={cn(
                     "text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider",
                     alert.type === 'CRITICAL' ? 'bg-accent-red/10 text-accent-red' :
                     alert.type === 'WARNING' ? 'bg-accent-orange/10 text-accent-orange' : 'bg-emerald-100 text-emerald-700'
                   )}>{alert.type}</span>
                   <span className="text-[10px] font-mono text-sleek-slate-400 uppercase">{alert.time}</span>
                 </div>
                 <p className="text-xs font-semibold text-sleek-slate-700 group-hover:text-indigo-600 transition-colors">{alert.msg}</p>
               </div>
             ))}
          </div>
          <div className="p-4 border-t border-sleek-slate-100 bg-sleek-slate-50/10">
             <button className="w-full py-2 text-[10px] font-bold uppercase tracking-widest text-sleek-slate-500 hover:text-sleek-slate-900 transition-colors">Clear Notification Stack</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const MapScreen = () => {
  const [bins, setBins] = useState<Bin[]>([]);

  useEffect(() => {
    fetch('/api/bins')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(setBins)
      .catch(err => console.error('Map fetch error:', err));
  }, []);

  return (
    <div className="h-[calc(100vh-64px)] relative overflow-hidden bg-sleek-slate-100">
      {/* Decorative Grid - Mock Map */}
      <div className="absolute inset-0 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, rgba(148, 163, 184, 0.2) 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }} />
      
      {/* City Blocks Simulation */}
      <div className="absolute inset-0 p-20 grid grid-cols-6 grid-rows-4 gap-8 opacity-40 grayscale">
         {Array.from({ length: 24 }).map((_, i) => (
           <div key={i} className="bg-white border border-sleek-slate-200 rounded shadow-sm" />
         ))}
      </div>

      {/* Interactive Bin Markers */}
      <div className="absolute inset-0">
        {bins.map((bin, i) => (
          <motion.div
            key={bin.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
            style={{ 
              top: `${20 + (bin.location.lat - 40.68) * 500}%`, 
              left: `${20 + (bin.location.lng + 74.05) * 500}%` 
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 group z-20"
          >
            <div className={cn(
              "w-6 h-6 rounded-full border-2 border-white flex items-center justify-center transition-transform hover:scale-125 cursor-pointer shadow-lg",
              bin.fillLevel > 80 ? "bg-accent-red" : bin.fillLevel > 50 ? "bg-accent-orange" : "bg-indigo-600"
            )}>
               <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            </div>
            
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none scale-90 group-hover:scale-100 transition-transform">
              <div className="sleek-card p-3 whitespace-nowrap min-w-[150px] shadow-xl">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <p className="text-[10px] font-bold font-mono text-sleek-slate-400 uppercase tracking-widest">{bin.id}</p>
                  <span className={cn(
                    "text-[8px] font-bold px-1.5 py-0.5 rounded uppercase",
                    bin.status === 'alert' ? 'bg-accent-red/10 text-accent-red' : 'bg-emerald-50 text-emerald-600'
                  )}>{bin.status}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-sleek-slate-800">{bin.type.toUpperCase()}</span>
                  <span className="text-xs font-bold text-sleek-slate-900">{bin.fillLevel}%</span>
                </div>
                <div className="w-full h-1 bg-sleek-slate-100 rounded-full mt-2 overflow-hidden">
                  <div 
                    className={cn(
                      "h-full transition-all duration-500",
                      bin.fillLevel > 80 ? "bg-accent-red" : bin.fillLevel > 50 ? "bg-accent-orange" : "bg-indigo-500"
                    )} 
                    style={{ width: `${bin.fillLevel}%` }} 
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Map UI Overlays */}
      <div className="absolute top-8 left-8 space-y-4">
         <div className="sleek-card p-4 flex flex-col gap-2 min-w-[180px]">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-sleek-slate-400 mb-2 border-b border-sleek-slate-100 pb-2">Tracking Layers</h3>
            {[
              { id: 'bins', label: 'Waste Assets', active: true },
              { id: 'trucks', label: 'Fleet Nodes', active: true },
              { id: 'routes', label: 'Predicted Paths', active: false },
            ].map(layer => (
              <label key={layer.id} className="flex items-center gap-3 cursor-pointer group">
                <div className={cn(
                  "w-4 h-4 rounded border transition-all", 
                  layer.active ? "bg-indigo-600 border-indigo-600" : "bg-white border-sleek-slate-200 group-hover:border-sleek-slate-400"
                )}>
                  {layer.active && <div className="w-full h-full flex items-center justify-center text-white"><X className="w-2.5 h-2.5 rotate-45" /></div>}
                </div>
                <span className="text-xs font-semibold text-sleek-slate-600 group-hover:text-sleek-slate-900 transition-colors">{layer.label}</span>
              </label>
            ))}
         </div>
      </div>

      <div className="absolute bottom-8 right-8">
         <div className="sleek-card p-2 flex gap-1">
            <button className="w-8 h-8 flex items-center justify-center hover:bg-sleek-slate-50 rounded transition-colors text-sleek-slate-600 hover:text-indigo-600 font-bold text-lg">+</button>
            <div className="w-px bg-sleek-slate-100 mx-1 self-stretch" />
            <button className="w-8 h-8 flex items-center justify-center hover:bg-sleek-slate-50 rounded transition-colors text-sleek-slate-600 hover:text-indigo-600 font-bold text-lg">−</button>
         </div>
      </div>

      <div className="absolute bottom-8 left-8 sleek-card p-4">
         <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500" />
              <span className="text-[9px] font-bold uppercase tracking-widest text-sleek-slate-500">Normal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-orange" />
              <span className="text-[9px] font-bold uppercase tracking-widest text-sleek-slate-500">Warning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-red" />
              <span className="text-[9px] font-bold uppercase tracking-widest text-sleek-slate-500">Critical</span>
            </div>
         </div>
      </div>
    </div>
  );
};

const BinsScreen = () => {
  const [bins, setBins] = useState<Bin[]>([]);

  useEffect(() => {
    fetch('/api/bins')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(setBins)
      .catch(err => console.error('Bins fetch error:', err));
  }, []);

  return (
    <div className="p-8 space-y-6 h-[calc(100vh-64px)] overflow-y-auto">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
           {['All Assets', 'General', 'Recycling', 'Organic', 'Incidents'].map((tab, i) => (
             <button key={tab} className={cn("tech-tab", i === 0 && "tech-tab-active")}>
               {tab}
             </button>
           ))}
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-bold text-sm shadow-md shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all">
          + Deploy New Node
        </button>
      </div>

      <div className="sleek-card overflow-hidden">
        <div className="grid grid-cols-4 gap-4 px-6 py-3 bg-sleek-slate-50/50 border-b border-sleek-slate-100 cursor-default font-bold uppercase text-[10px] tracking-widest text-sleek-slate-400">
          <div>Identifier</div>
          <div>Asset Category</div>
          <div>Load Metrics</div>
          <div>Node Status</div>
        </div>
        <div className="divide-y divide-sleek-slate-50">
          {bins.map(bin => (
            <div key={bin.id} className="grid grid-cols-4 gap-4 px-6 py-4 items-center hover:bg-sleek-slate-50 transition-colors group">
              <div className="font-mono text-indigo-600 font-semibold text-sm">{bin.id}</div>
              <div className="flex items-center gap-2">
                {bin.type === 'recycling' ? <Recycle className="w-4 h-4 text-indigo-500" /> : 
                 bin.type === 'organic' ? <Leaf className="w-4 h-4 text-emerald-500" /> : 
                 <Trash2 className="w-4 h-4 text-sleek-slate-400" />}
                <span className="capitalize text-sm font-medium text-sleek-slate-700">{bin.type}</span>
              </div>
              <div className="space-y-1.5 pr-8">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-sleek-slate-400 uppercase">CAPACITY</span>
                  <span className={cn(bin.fillLevel > 80 ? "text-accent-red" : "text-sleek-slate-900")}>{bin.fillLevel}%</span>
                </div>
                <div className="w-full h-1 bg-sleek-slate-100 rounded-full overflow-hidden">
                   <div 
                     className={cn(
                       "h-full transition-all duration-700",
                       bin.fillLevel > 80 ? "bg-accent-red" : bin.fillLevel > 50 ? "bg-accent-orange" : "bg-indigo-500"
                     )} 
                     style={{ width: `${bin.fillLevel}%` }} 
                   />
                </div>
              </div>
              <div>
                <span className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border",
                  bin.status === 'alert' ? "bg-accent-red/5 text-accent-red border-accent-red/10" : 
                  "bg-emerald-50 text-emerald-600 border-emerald-100"
                )}>
                  {bin.status === 'alert' ? 'Sync Error' : 'Active'}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="px-6 py-3 border-t border-sleek-slate-100 bg-sleek-slate-50/30 flex items-center justify-between">
           <span className="text-xs text-sleek-slate-400">Showing {bins.length} connected assets</span>
           <div className="flex gap-2">
              <button className="px-3 py-1 text-xs font-bold text-sleek-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">Prev</button>
              <button className="px-3 py-1 text-xs font-bold text-sleek-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

const FleetScreen = () => {
  const [trucks, setTrucks] = useState<Truck[]>([]);

  useEffect(() => {
    fetch('/api/trucks')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(setTrucks)
      .catch(err => console.error('Fetch error:', err));
  }, []);

  return (
    <div className="p-8 space-y-8 h-[calc(100vh-64px)] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {trucks.map(truck => (
          <div key={truck.id} className="sleek-card group overflow-hidden border-sleek-slate-200">
            <div className="aspect-video bg-sleek-slate-900 p-6 flex flex-col items-center justify-center relative overflow-hidden">
               <TruckIcon className="w-32 h-32 text-white/5 absolute -right-8 -bottom-8 rotate-12" />
               <motion.div
                 whileHover={{ scale: 1.1, rotate: 2 }}
                 className="p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-2 relative z-10"
               >
                 <TruckIcon className="w-10 h-10" />
               </motion.div>
               <h3 className="text-lg font-bold text-white relative z-10">{truck.id}</h3>
               <div className="absolute top-4 right-4">
                  <span className={cn(
                    "text-[8px] font-black px-2 py-1 rounded-full uppercase tracking-tighter shadow-sm",
                    truck.status === 'active' ? "bg-emerald-500 text-white" : 
                    truck.status === 'maintenance' ? "bg-accent-orange text-white" : "bg-sleek-slate-700 text-white"
                  )}>
                    {truck.status}
                  </span>
               </div>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] text-sleek-slate-400 uppercase tracking-widest font-bold mb-1">Assigned Pilot</p>
                  <p className="text-sm font-bold text-sleek-slate-900">{truck.driver || 'Unassigned'}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-sleek-slate-400 uppercase tracking-widest font-bold mb-1">Payload Load</p>
                  <p className="text-lg font-black text-sleek-slate-900 tabular-nums">{truck.capacity}%</p>
                </div>
              </div>
              <div className="space-y-1">
                 <div className="w-full h-1.5 bg-sleek-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${truck.capacity}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-indigo-600 rounded-full" 
                    />
                 </div>
              </div>
              <div className="flex gap-2">
                 <button className="flex-1 py-1.5 bg-white rounded-lg border border-sleek-slate-200 text-[10px] font-bold uppercase tracking-widest text-sleek-slate-600 hover:border-indigo-600 hover:text-indigo-600 transition-all">Telemetry</button>
                 <button className="flex-1 py-1.5 bg-indigo-600 rounded-lg text-[10px] font-bold uppercase tracking-widest text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">Establish Link</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MonitoringScreen = () => {
  const [bins, setBins] = useState<Bin[]>([]);

  useEffect(() => {
    fetch('/api/bins').then(res => res.json()).then(setBins);
  }, []);

  return (
    <div className="p-8 space-y-6 h-[calc(100vh-64px)] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Critical Bins" value={bins.filter(b => b.fillLevel > 80).length} icon={TriangleAlert} color="bg-accent-red" />
        <StatCard label="Online Nodes" value={bins.length} icon={Activity} color="bg-indigo-600" />
        <StatCard label="Avg Load" value={`${Math.round(bins.reduce((acc, b) => acc + b.fillLevel, 0) / (bins.length || 1))}%`} icon={BarChart3} color="bg-emerald-500" />
      </div>

      <div className="sleek-card">
        <div className="p-4 border-b border-sleek-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-sleek-slate-500">Live Device Stream</h2>
        </div>
        <div className="divide-y divide-sleek-slate-50">
          {bins.map(bin => (
            <div key={bin.id} className="p-4 flex items-center justify-between group hover:bg-sleek-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={cn("w-2 h-2 rounded-full", bin.fillLevel > 80 ? "bg-red-500 animate-pulse" : "bg-emerald-500")} />
                <span className="font-mono text-xs font-bold text-sleek-slate-700">{bin.id}</span>
                <span className="text-[10px] uppercase font-bold text-sleek-slate-400">{bin.type}</span>
              </div>
              <div className="flex items-center gap-8">
                 <div className="w-32 h-1.5 bg-sleek-slate-100 rounded-full overflow-hidden">
                    <div className={cn("h-full", bin.fillLevel > 80 ? "bg-red-500" : "bg-indigo-500")} style={{ width: `${bin.fillLevel}%` }} />
                 </div>
                 <span className="text-xs font-bold w-8 text-right tabular-nums">{bin.fillLevel}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ComplaintsScreen = () => {
  const [complaints, setComplaints] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/complaints').then(res => res.json()).then(setComplaints);
  }, []);

  return (
    <div className="p-8 space-y-6 h-[calc(100vh-64px)] overflow-y-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-sleek-slate-900">Citizen Inquiries</h2>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest">Mark All as Read</button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {complaints.length > 0 ? complaints.map(c => (
          <div key={c.id} className="sleek-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-sleek-slate-100 flex items-center justify-center text-sleek-slate-400">
                  <MessageSquare className="w-5 h-5" />
               </div>
               <div>
                  <h3 className="text-sm font-bold text-sleek-slate-800">{c.title}</h3>
                  <p className="text-[10px] text-sleek-slate-400 uppercase tracking-widest font-semibold">{c.created_at}</p>
               </div>
            </div>
            <div className="flex items-center gap-4">
               <span className={cn("px-2 py-1 rounded text-[8px] font-black uppercase tracking-tighter shadow-sm", c.status === 'pending' ? "bg-accent-orange text-white" : "bg-emerald-500 text-white")}>
                  {c.status}
               </span>
               <button className="p-2 text-sleek-slate-400 hover:text-indigo-600 transition-colors">
                  <Search className="w-4 h-4" />
               </button>
            </div>
          </div>
        )) : (
          <div className="text-center py-20 opacity-40">
             <MessageSquare className="w-12 h-12 mx-auto mb-4" />
             <p className="text-sm font-bold uppercase tracking-widest">No active complaints found</p>
          </div>
        )}
      </div>
    </div>
  );
};

const PaymentsScreen = () => {
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/payments').then(res => res.json()).then(setPayments);
  }, []);

  return (
    <div className="p-8 space-y-6 h-[calc(100vh-64px)] overflow-y-auto uppercase tabular-nums">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Monthly Revenue" value="$42,500" icon={CreditCard} color="bg-indigo-600" trend="+8.4%" />
        <StatCard label="Pending Dues" value="$12,840" icon={Bell} color="bg-accent-orange" />
        <StatCard label="Collection Rate" value="94.2%" icon={Activity} color="bg-emerald-500" />
      </div>

      <div className="sleek-card">
        <div className="p-6 border-b border-sleek-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-widest text-sleek-slate-500">Transaction History</h2>
          <button className="text-[10px] font-bold text-indigo-600 border border-indigo-100 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">Download Ledger</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-sleek-slate-50 text-[10px] font-bold text-sleek-slate-400 tracking-widest border-b border-sleek-slate-100">
               <tr>
                 <th className="px-6 py-4">TX_ID</th>
                 <th className="px-6 py-4">Service Type</th>
                 <th className="px-6 py-4">Amount</th>
                 <th className="px-6 py-4">Status</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-sleek-slate-50">
               {payments.map(p => (
                 <tr key={p.id} className="hover:bg-sleek-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs font-bold text-indigo-600">#PAY-{p.id.toString().padStart(4, '0')}</td>
                    <td className="px-6 py-4 text-xs font-bold text-sleek-slate-700">{p.type}</td>
                    <td className="px-6 py-4 text-xs font-bold text-sleek-slate-900">${p.amount}</td>
                    <td className="px-6 py-4">
                       <span className={cn("text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-tighter", p.status === 'pending' ? "bg-accent-orange/10 text-accent-orange border border-accent-orange/20" : "bg-emerald-100 text-emerald-700 border border-emerald-200")}>
                          {p.status}
                       </span>
                    </td>
                 </tr>
               ))}
               {!payments.length && (
                 <tr><td colSpan={4} className="px-6 py-20 text-center text-xs font-bold text-sleek-slate-400 tracking-widest">No recent transactions recorded</td></tr>
               )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const CitizenDashboard = () => (
  <div className="p-8 space-y-8 h-[calc(100vh-64px)] overflow-y-auto">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
           <User className="w-6 h-6" />
        </div>
        <div>
           <h2 className="text-xl font-bold text-sleek-slate-900">Welcome, Citizen</h2>
           <p className="text-xs text-sleek-slate-400 font-bold uppercase tracking-widest">Sector 7 • Resident ID: #8821</p>
        </div>
      </div>
      <div className="flex gap-3">
         <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-md shadow-indigo-100">Quick Request</button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <div className="sleek-card p-6 border-l-4 border-l-indigo-500">
          <p className="text-[10px] font-bold text-sleek-slate-400 uppercase tracking-widest mb-2">Next Collection</p>
          <p className="text-2xl font-bold text-sleek-slate-900">Tomorrow, 08:30 AM</p>
          <div className="mt-4 flex items-center gap-2 text-emerald-600 text-xs font-bold">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
             Confirmed by HQ
          </div>
       </div>
       <div className="sleek-card p-6 border-l-4 border-l-accent-orange">
          <p className="text-[10px] font-bold text-sleek-slate-400 uppercase tracking-widest mb-2">Pending Dues</p>
          <p className="text-2xl font-bold text-sleek-slate-900">$42.50</p>
          <button className="mt-4 text-xs font-bold text-indigo-600 uppercase tracking-widest">Pay Now →</button>
       </div>
       <div className="sleek-card p-6 border-l-4 border-l-emerald-500">
          <p className="text-[10px] font-bold text-sleek-slate-400 uppercase tracking-widest mb-2">Impact Score</p>
          <p className="text-2xl font-bold text-sleek-slate-900">1,240 pts</p>
          <p className="mt-4 text-xs text-sleek-slate-400 font-medium">Top 5% Eco-Contributor</p>
       </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
       <div className="sleek-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-sleek-slate-500 mb-6 flex items-center gap-2">
             <ClipboardList className="w-4 h-4" /> 
             Service Requests
          </h3>
          <div className="space-y-4">
             {[
               { id: 1, type: 'Hazardous Waste', status: 'Pending', date: 'Oct 24' },
               { id: 2, type: 'Bulky Pickup', status: 'Completed', date: 'Oct 12' },
             ].map(r => (
               <div key={r.id} className="flex items-center justify-between p-3 rounded-lg bg-sleek-slate-50 border border-sleek-slate-100">
                  <div>
                     <p className="text-sm font-bold text-sleek-slate-800">{r.type}</p>
                     <p className="text-[10px] text-sleek-slate-400 font-bold uppercase">{r.date}</p>
                  </div>
                  <span className={cn("text-[9px] font-black px-2 py-0.5 rounded uppercase", r.status === 'Pending' ? "bg-accent-orange/10 text-accent-orange" : "bg-emerald-100 text-emerald-700")}>{r.status}</span>
               </div>
             ))}
          </div>
       </div>
       <div className="sleek-card p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-sleek-slate-500 mb-6 flex items-center gap-2">
             <MessageSquare className="w-4 h-4" />
             My Complaints
          </h3>
          <div className="flex flex-col items-center justify-center py-10 text-sleek-slate-300">
             <MessageSquare className="w-8 h-8 mb-4 opacity-50" />
             <p className="text-xs font-bold uppercase tracking-widest">No active tickets</p>
          </div>
       </div>
    </div>
  </div>
);

const DriverDashboard = () => (
  <div className="p-8 space-y-8 h-[calc(100vh-64px)] overflow-y-auto uppercase tabular-nums">
    <div className="flex items-center justify-between">
       <div>
          <h2 className="text-2xl font-black italic tracking-tighter text-sleek-slate-900">PILOT CONSOLE V4.2</h2>
          <p className="text-xs font-bold text-indigo-600 tracking-widest">Unit: TRUCK-008 • Assigned Route: NORTH-ALPHA</p>
       </div>
       <div className="bg-red-600 text-white px-6 py-2 rounded-lg text-xs font-black animate-pulse">EMERGENCY SOS</div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
       <div className="lg:col-span-2 space-y-8">
          <div className="sleek-card bg-sleek-slate-900 text-white p-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-20">
                <Milestone className="w-40 h-40" />
             </div>
             <p className="text-[10px] font-bold text-slate-500 tracking-[0.3em] mb-4">CURRENT DESTINATION</p>
             <h3 className="text-5xl font-black italic mb-8">NODE_#104_SECTOR_A</h3>
             <div className="grid grid-cols-3 gap-8">
                <div>
                  <p className="text-[10px] font-bold text-slate-500">ETA</p>
                  <p className="text-2xl font-bold">12:40</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500">DISTANCE</p>
                  <p className="text-2xl font-bold">1.4km</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500">TRAFFIC</p>
                  <p className="text-2xl font-bold text-emerald-400">CLEAR</p>
                </div>
             </div>
          </div>

          <div className="sleek-card overflow-hidden">
             <div className="p-4 bg-sleek-slate-50 border-b border-sleek-slate-100 flex items-center justify-between">
                <h3 className="text-[10px] font-bold tracking-widest text-sleek-slate-400">UPCOMING BINS</h3>
                <span className="text-[10px] font-bold text-indigo-600">8 NODES REMAINING</span>
             </div>
             <div className="divide-y divide-sleek-slate-50">
                {[
                  { id: '#105', addr: '42 Wallaby Way', level: '82%', load: 'HIGH' },
                  { id: '#106', addr: '12 North Ave', level: '45%', load: 'NORMAL' },
                ].map(b => (
                  <div key={b.id} className="p-4 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded bg-sleek-slate-100 flex items-center justify-center font-bold text-xs">{b.id}</div>
                        <div>
                           <p className="text-xs font-bold text-sleek-slate-800">{b.addr}</p>
                           <p className="text-[9px] font-bold text-sleek-slate-400">FILL LEVEL: {b.level}</p>
                        </div>
                     </div>
                     <span className={cn("text-[9px] font-black px-2 py-0.5 rounded", b.load === 'HIGH' ? "bg-red-500 text-white" : "bg-sleek-slate-700 text-white")}>{b.load}</span>
                  </div>
                ))}
             </div>
          </div>
       </div>

       <div className="space-y-8">
          <div className="sleek-card p-6">
             <h3 className="text-[10px] font-bold tracking-widest text-sleek-slate-400 mb-6">TRUCK TELEMETRY</h3>
             <div className="space-y-6">
                <div>
                   <div className="flex justify-between text-[10px] font-bold mb-2">
                      <span>FUEL CELLS</span>
                      <span className="text-emerald-500">84%</span>
                   </div>
                   <div className="w-full h-1.5 bg-sleek-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[84%]" />
                   </div>
                </div>
                <div>
                   <div className="flex justify-between text-[10px] font-bold mb-2">
                      <span>PAYLOAD COMPACTOR</span>
                      <span className="text-accent-orange">62%</span>
                   </div>
                   <div className="w-full h-1.5 bg-sleek-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-accent-orange w-[62%]" />
                   </div>
                </div>
             </div>
          </div>
          <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-200">START NAVIGATION</button>
          <button className="w-full py-4 bg-white border border-sleek-slate-200 text-sleek-slate-600 rounded-2xl font-black text-sm">END SHIFT</button>
       </div>
    </div>
  </div>
);

const PlaceholderScreen = ({ title }: { title: string }) => (
  <div className="p-10 flex flex-col items-center justify-center h-[calc(100vh-120px)] space-y-4">
    <div className="w-20 h-20 rounded-[2.5rem] bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-4 rotate-3 animate-pulse">
       <BarChart3 className="w-10 h-10 text-indigo-400" />
    </div>
    <h2 className="text-xl font-bold text-sleek-slate-900 tracking-tight">{title}</h2>
    <p className="text-sleek-slate-500 text-sm max-w-sm text-center font-medium leading-relaxed">This module is currently being provisioned. Advanced analytics and integration nodes will be available shortly.</p>
    <div className="pt-4 flex gap-3">
      <button className="px-6 py-2 bg-white border border-sleek-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest text-sleek-slate-600 hover:bg-sleek-slate-50 transition-colors shadow-sm">Audit Manifest</button>
      <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100">Initialize Module</button>
    </div>
  </div>
);

// --- Layout ---

const MainContent = () => {
  const location = useLocation();
  const getTitle = () => {
    switch(location.pathname) {
      case '/analytics': return 'Analytics Hub';
      case '/citizen': return 'Citizen Portal';
      case '/driver': return 'Driver Console';
      case '/map': return 'Geospatial Assets';
      case '/monitoring': return 'Smart Monitoring';
      case '/routes': return 'Route Optimization';
      case '/fleet': return 'Fleet Node Control';
      case '/complaints': return 'Citizen Support';
      case '/payments': return 'Revenue & Billing';
      case '/requests': return 'Waste Service Requests';
      case '/reports': return 'Operational Reports';
      case '/settings': return 'System Parameters';
      default: return 'CityWide Management';
    }
  };

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      <Header title={getTitle()} />
      <div className="flex-1 overflow-hidden">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            <Routes>
              <Route path="/analytics" element={<DashboardScreen />} />
              <Route path="/citizen" element={<CitizenDashboard />} />
              <Route path="/driver" element={<DriverDashboard />} />
              <Route path="/map" element={<MapScreen />} />
              <Route path="/monitoring" element={<MonitoringScreen />} />
              <Route path="/routes" element={<PlaceholderScreen title="Route Optimization" />} />
              <Route path="/fleet" element={<FleetScreen />} />
              <Route path="/complaints" element={<ComplaintsScreen />} />
              <Route path="/payments" element={<PaymentsScreen />} />
              <Route path="/requests" element={<PlaceholderScreen title="Waste Requests" />} />
              <Route path="/reports" element={<PlaceholderScreen title="System Reports" />} />
              <Route path="/settings" element={<PlaceholderScreen title="Configuration" />} />
            </Routes>
          </motion.div>
      </div>
    </main>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className={cn(
      "h-screen select-none",
      isLanding ? "overflow-auto" : "flex bg-sleek-slate-50 text-sleek-slate-900 overflow-hidden"
    )}>
      {!isLanding && <Sidebar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="*" element={<MainContent />} />
      </Routes>
    </div>
  );
}
