
import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  Download, 
  Calendar, 
  Filter, 
  TrendingUp, 
  Box, 
  Layers, 
  Maximize2,
  ChevronRight,
  Target,
  Crown,
  Activity
} from 'lucide-react';

const data = [
  { name: 'Jan', Taxi: 4000, Moto: 2400, Bus: 2400, total: 8800 },
  { name: 'Fév', Taxi: 3000, Moto: 1398, Bus: 2210, total: 6608 },
  { name: 'Mar', Taxi: 2000, Moto: 9800, Bus: 2290, total: 14090 },
  { name: 'Avr', Taxi: 2780, Moto: 3908, Bus: 2000, total: 8688 },
  { name: 'Mai', Taxi: 5890, Moto: 4800, Bus: 4181, total: 14871 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const pieData = [
  { name: 'Taxi', value: 45 },
  { name: 'VIP', value: 25 },
  { name: 'Moto', value: 20 },
  { name: 'Bus', value: 10 },
];

// Custom 3D Bar Shape for Recharts
const Custom3DBar = (props: any) => {
  const { fill, x, y, width, height } = props;
  const depth = 10; // Depth of the 3D effect

  return (
    <g>
      {/* Side face (shadow) */}
      <path
        d={`M ${x + width} ${y} L ${x + width + depth} ${y - depth} L ${x + width + depth} ${y + height - depth} L ${x + width} ${y + height} Z`}
        fill={fill}
        filter="brightness(0.7)"
      />
      {/* Top face */}
      <path
        d={`M ${x} ${y} L ${x + depth} ${y - depth} L ${x + width + depth} ${y - depth} L ${x + width} ${y} Z`}
        fill={fill}
        filter="brightness(1.2)"
      />
      {/* Front face (main) */}
      <rect x={x} y={y} width={width} height={height} fill={fill} />
    </g>
  );
};

const Reports: React.FC = () => {
  const [activeTab, setActiveTab] = useState('revenue');

  return (
    <div className="space-y-10 animate-fadeIn pb-20 overflow-visible">
      {/* Header avec Perspective 3D */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-200">
              <Activity className="text-white" size={24} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Analytics & Intelligence</h2>
          </div>
          <p className="text-slate-500 font-medium max-w-xl">
            Analyse dimensionnelle de la performance du groupe <span className="text-blue-600 font-bold">MBS GESTION</span>.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm">
            <Calendar size={18} />
            Période
          </button>
          <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm">
            <Filter size={18} />
            Filtrer
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
            <Download size={18} />
            Export 3D PDF
          </button>
        </div>
      </div>

      {/* KPI 3D CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <ReportsCard 
          title="Rentabilité Globale" 
          value="24.8M" 
          unit="FCFA" 
          trend="+15.4%" 
          color="blue"
          icon={<TrendingUp size={20} />}
        />
        <ReportsCard 
          title="Taux d'Utilisation" 
          value="92.4" 
          unit="%" 
          trend="+2.1%" 
          color="green"
          icon={<Target size={20} />}
        />
        <ReportsCard 
          title="Score Sécurité" 
          value="4.8" 
          unit="/5" 
          trend="+0.3" 
          color="orange"
          icon={<Box size={20} />}
        />
        <ReportsCard 
          title="Flotte Active" 
          value="42" 
          unit="Unités" 
          trend="Max" 
          color="indigo"
          icon={<Crown size={20} />}
        />
      </div>

      {/* MAIN 3D CHART SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 overflow-visible">
        {/* Large 3D Bar Chart */}
        <div className="lg:col-span-2 relative group">
          <div className="absolute inset-0 bg-blue-600/5 rounded-[3.5rem] transform rotate-1 translate-y-4 -z-10 group-hover:rotate-2 transition-transform duration-700"></div>
          <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-2xl relative z-10 overflow-hidden">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <Layers size={20} className="text-blue-600" /> Comparaison Volumétrique
                </h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Revenus par catégorie de véhicule</p>
              </div>
              <div className="flex bg-slate-50 p-1.5 rounded-2xl">
                <button 
                  onClick={() => setActiveTab('revenue')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'revenue' ? 'bg-white shadow-md text-blue-600' : 'text-slate-400'}`}
                >
                  Mensuel
                </button>
                <button 
                  onClick={() => setActiveTab('volume')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'volume' ? 'bg-white shadow-md text-blue-600' : 'text-slate-400'}`}
                >
                  Annuel
                </button>
              </div>
            </div>

            <div className="h-[400px] w-full mt-4 transform xl:perspective-[1000px] xl:rotateX(5deg) transition-transform duration-1000">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)', padding: '20px' }}
                    cursor={{ fill: '#f8fafc', radius: 20 }}
                  />
                  <Legend iconType="circle" />
                  <Bar dataKey="Taxi" fill="#3b82f6" shape={<Custom3DBar />} />
                  <Bar dataKey="Moto" fill="#f59e0b" shape={<Custom3DBar />} />
                  <Bar dataKey="Bus" fill="#10b981" shape={<Custom3DBar />} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* 3D Donut Chart */}
        <div className="relative group">
          <div className="absolute inset-0 bg-slate-900/5 rounded-[3.5rem] transform -rotate-1 translate-y-4 -z-10 group-hover:-rotate-2 transition-transform duration-700"></div>
          <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-2xl relative z-10 flex flex-col h-full">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Répartition Actifs</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Part de marché interne</p>
            </div>
            
            <div className="flex-1 flex items-center justify-center py-10 transform xl:perspective-[1000px] xl:rotateY(-10deg)">
              <div className="relative w-full h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <defs>
                      <filter id="shadow">
                        <feDropShadow dx="2" dy="2" stdDeviation="4" floodOpacity="0.2"/>
                      </filter>
                    </defs>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={COLORS[index % COLORS.length]} 
                          style={{ filter: 'url(#shadow)' }}
                        />
                      ))}
                    </Pie>
                    <Tooltip 
                       contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text for Donut */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-black text-slate-900 leading-none">100%</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Total Flotte</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {pieData.map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                    <span className="text-xs font-black text-slate-700 uppercase tracking-widest">{item.name}</span>
                  </div>
                  <span className="text-sm font-black text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECONDARY AREA CHART - EVOLUTION */}
      <div className="relative group overflow-visible">
        <div className="absolute inset-0 bg-indigo-600/5 rounded-[3.5rem] transform translate-y-6 -z-10 transition-transform duration-700 group-hover:translate-y-4"></div>
        <div className="bg-slate-900 p-10 rounded-[3.5rem] shadow-2xl relative z-10 text-white overflow-hidden">
          <div className="absolute top-0 right-0 p-20 opacity-10">
            <Maximize2 size={300} className="text-white" />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 relative z-20">
            <div className="space-y-2">
              <h3 className="text-2xl font-black tracking-tight">Courbe de Croissance Profonde</h3>
              <p className="text-indigo-300 font-bold uppercase tracking-widest text-xs">Projection algorithmique de la rentabilité mensuelle</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Projection Q4</p>
                <p className="text-2xl font-black text-indigo-400">+28.4%</p>
              </div>
              <button className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all">
                <Maximize2 size={24} />
              </button>
            </div>
          </div>

          <div className="h-[300px] w-full transform xl:perspective-[1000px] xl:rotateX(-5deg)">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '16px', color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#818cf8" 
                  strokeWidth={6}
                  fillOpacity={1} 
                  fill="url(#colorTotal)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// Subcomponent for 3D KPI Cards
const ReportsCard: React.FC<{ title: string, value: string, unit: string, trend: string, color: 'blue' | 'green' | 'orange' | 'indigo', icon: React.ReactNode }> = ({ title, value, unit, trend, color, icon }) => {
  const colorMap = {
    blue: 'from-blue-500 to-blue-700 shadow-blue-200 text-white',
    green: 'from-green-500 to-green-700 shadow-green-200 text-white',
    orange: 'from-orange-500 to-orange-700 shadow-orange-200 text-white',
    indigo: 'from-indigo-600 to-indigo-800 shadow-indigo-200 text-white'
  };

  const bgMap = {
    blue: 'bg-blue-600/10',
    green: 'bg-green-600/10',
    orange: 'bg-orange-600/10',
    indigo: 'bg-indigo-600/10'
  };

  const textMap = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    orange: 'text-orange-600',
    indigo: 'text-indigo-600'
  };

  return (
    <div className="relative group cursor-pointer perspective-1000">
      <div className="absolute inset-0 bg-slate-100 rounded-[2.5rem] transform translate-y-3 translate-x-1 transition-transform group-hover:translate-y-5 group-hover:translate-x-2 duration-500"></div>
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative z-10 transition-all duration-500 group-hover:-translate-y-2 group-hover:-translate-x-1 overflow-hidden">
        {/* Decorator circle */}
        <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-150 duration-700 ${bgMap[color]}`}></div>
        
        <div className="flex items-center justify-between mb-6">
          <div className={`p-4 rounded-[1.5rem] bg-gradient-to-br shadow-xl ${colorMap[color]}`}>
            {icon}
          </div>
          <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${trend.startsWith('+') ? 'text-green-500' : 'text-slate-400'}`}>
            {trend}
            <ChevronRight size={14} />
          </div>
        </div>
        
        <div className="space-y-1">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
          <div className="flex items-baseline gap-2">
            <h4 className="text-3xl font-black text-slate-900 tabular-nums">{value}</h4>
            <span className={`text-xs font-black uppercase tracking-wider ${textMap[color]}`}>{unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
