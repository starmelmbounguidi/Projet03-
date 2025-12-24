
import React, { useMemo, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Car, 
  AlertTriangle, 
  ArrowUpRight, 
  CheckCircle2,
  Clock
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { voiceService } from '../services/VoiceService';

const data = [
  { name: 'Lun', revenue: 150000, expenses: 40000 },
  { name: 'Mar', revenue: 180000, expenses: 45000 },
  { name: 'Mer', revenue: 160000, expenses: 38000 },
  { name: 'Jeu', revenue: 210000, expenses: 50000 },
  { name: 'Ven', revenue: 250000, expenses: 60000 },
  { name: 'Sam', revenue: 300000, expenses: 75000 },
  { name: 'Dim', revenue: 280000, expenses: 70000 },
];

const alerts = [
  { id: 1, type: 'danger', message: 'Assurance expire dans 3 jours - TAXI-001', icon: <AlertTriangle className="text-red-500" />, voice: "Alerte Assurance! Le véhicule TAXI-001 expire bientôt." },
  { id: 2, type: 'warning', message: 'Visite technique requise - VIP-004', icon: <Clock className="text-orange-500" />, voice: "Rappel Visite Technique pour le VIP-004." },
  { id: 3, type: 'error', message: 'Contrôle Alcoolémie POSITIF - Chauffeur Jean M.', icon: <AlertTriangle className="text-red-700" />, voice: "Urgent! Contrôle d'alcoolémie positif pour Jean Makosso." },
];

const Dashboard: React.FC = () => {
  useEffect(() => {
    // Random voice alert on mount
    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
    voiceService.announce(randomAlert.voice);
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Bienvenue, Boss Starmel</h2>
          <p className="text-slate-500">Voici l'état actuel de votre flotte pour aujourd'hui.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium">
          <Clock size={16} className="text-blue-500" />
          <span>Mise à jour: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Revenu Journalier" value="845,000 FCFA" change="+12.5%" trend="up" icon={<TrendingUp />} />
        <StatCard title="Courses Terminées" value="142" change="+8.2%" trend="up" icon={<CheckCircle2 />} />
        <StatCard title="Véhicules Actifs" value="38 / 42" change="-2" trend="down" icon={<Car />} />
        <StatCard title="Dépenses du Jour" value="125,000 FCFA" change="+5.4%" trend="down" icon={<TrendingDown />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Performance Financière (Semaine)</h3>
            <select className="text-sm border-slate-200 rounded-md bg-slate-50 px-2 py-1 outline-none">
              <option>7 Derniers Jours</option>
              <option>30 Derniers Jours</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800">Alertes & Notifications</h3>
            <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded-full">3 NOUVELLES</span>
          </div>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2">
            {alerts.map((alert) => (
              <div 
                key={alert.id} 
                className={`p-4 rounded-lg border-l-4 flex items-start gap-3 transition-transform hover:scale-[1.02] cursor-pointer ${
                  alert.type === 'danger' ? 'bg-red-50 border-red-500' : 
                  alert.type === 'error' ? 'bg-slate-50 border-slate-800' : 'bg-orange-50 border-orange-500'
                }`}
                onClick={() => voiceService.announce(alert.voice)}
              >
                <div className="mt-1">{alert.icon}</div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{alert.message}</p>
                  <p className="text-xs text-slate-500 mt-1">Il y a 10 minutes</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
            Voir tout l'historique
          </button>
        </div>
      </div>

      {/* Quick Summary Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-600 rounded-xl p-6 text-white shadow-lg shadow-blue-200">
          <div className="flex justify-between items-center mb-4">
            <p className="text-blue-100">Solde Total en Caisse</p>
            <DollarSignBadge />
          </div>
          <h4 className="text-3xl font-bold">4,580,250 FCFA</h4>
          <div className="mt-4 pt-4 border-t border-blue-500/30 flex justify-between items-center text-sm">
            <span>Projection fin de mois</span>
            <span className="font-bold">+15%</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <h5 className="text-slate-500 text-sm font-medium mb-2">Pertes en Caisse (Mensuel)</h5>
          <p className="text-2xl font-bold text-red-600">45,000 FCFA</p>
          <div className="mt-4 flex items-center text-xs text-slate-500">
            <AlertTriangle size={14} className="mr-1 text-orange-500" />
            Vérifier les versements du 12 Mai
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <h5 className="text-slate-500 text-sm font-medium mb-2">Performance Chauffeurs</h5>
          <div className="flex items-end gap-2">
            <p className="text-2xl font-bold text-green-600">94%</p>
            <span className="text-xs text-slate-400 mb-1">Score Global</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-green-500 h-full" style={{ width: '94%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: string, change: string, trend: 'up' | 'down', icon: React.ReactNode }> = ({ title, value, change, trend, icon }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-lg ${trend === 'up' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
        {icon}
      </div>
      <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
        {change}
        <ArrowUpRight size={14} className={`ml-1 ${trend === 'down' ? 'rotate-90' : ''}`} />
      </div>
    </div>
    <p className="text-sm font-medium text-slate-500">{title}</p>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const DollarSignBadge = () => (
  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
    <TrendingUp size={16} />
  </div>
);

export default Dashboard;
