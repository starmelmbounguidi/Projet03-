
import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Download, 
  Plus, 
  Search,
  Filter,
  DollarSign,
  AlertCircle
} from 'lucide-react';

const Finance: React.FC = () => {
  const [entries, setEntries] = useState([
    { id: '1', date: '2024-05-15', type: 'REVENUE', category: 'Versement Journalier', amount: 16000, desc: 'Course #TR-990 - Chauffeur Pierre', driverPart: 4000, companyPart: 12000 },
    { id: '2', date: '2024-05-15', type: 'EXPENSE', category: 'Carburant', amount: 8000, desc: 'Plein Essence TAXI-001', driverPart: 0, companyPart: 8000 },
    { id: '3', date: '2024-05-14', type: 'LOSS', category: 'Manquant Versement', amount: 2000, desc: 'Écart de caisse Chauffeur Jean', driverPart: 0, companyPart: 2000 },
    { id: '4', date: '2024-05-14', type: 'REVENUE', category: 'Abonnement Entreprise', amount: 150000, desc: 'Paiement Mensuel GSN Ltd', driverPart: 0, companyPart: 150000 },
  ]);

  const totals = useMemo(() => {
    let rev = 0; let exp = 0; let loss = 0;
    entries.forEach(e => {
      if (e.type === 'REVENUE') rev += e.amount;
      if (e.type === 'EXPENSE') exp += e.amount;
      if (e.type === 'LOSS') loss += e.amount;
    });
    return { revenue: rev, expense: exp, loss, balance: rev - exp - loss };
  }, [entries]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gestion Financière</h2>
          <p className="text-slate-500">Encaissements, dépenses et solde en temps réel.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-700 transition-colors">
            <Download size={18} />
            <span className="text-sm font-medium">Export Rapport</span>
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
            <Plus size={18} />
            <span className="text-sm font-medium">Nouvelle Opération</span>
          </button>
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Revenus Totaux</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-slate-900">{totals.revenue.toLocaleString()}</h3>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg"><TrendingUp size={18} /></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Dépenses & Charges</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-slate-900">{totals.expense.toLocaleString()}</h3>
            <div className="p-2 bg-red-50 text-red-600 rounded-lg"><TrendingDown size={18} /></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Pertes en Caisse</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-red-600">{totals.loss.toLocaleString()}</h3>
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><AlertCircle size={18} /></div>
          </div>
        </div>
        <div className="bg-blue-600 p-6 rounded-xl shadow-lg shadow-blue-100 text-white">
          <p className="text-blue-100 text-xs font-bold uppercase tracking-wider mb-2">Solde Restant</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold">{totals.balance.toLocaleString()}</h3>
            <div className="p-2 bg-blue-500 rounded-lg"><Wallet size={18} /></div>
          </div>
        </div>
      </div>

      {/* Main Ledger Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Journal des Opérations</h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Rechercher..." className="pl-9 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none" />
            </div>
            <button className="p-1.5 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50"><Filter size={18} /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Catégorie</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3">Part Chauffeur (25%)</th>
                <th className="px-6 py-3">Part Société (75%)</th>
                <th className="px-6 py-3">Montant Total</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {entries.map(e => (
                <tr key={e.id} className="hover:bg-slate-50 transition-colors text-sm">
                  <td className="px-6 py-4 text-slate-500">{e.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      e.type === 'REVENUE' ? 'bg-green-100 text-green-700' : 
                      e.type === 'EXPENSE' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {e.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 italic">"{e.desc}"</td>
                  <td className="px-6 py-4 font-medium text-slate-500">{e.driverPart.toLocaleString()}</td>
                  <td className="px-6 py-4 font-medium text-blue-600">{e.companyPart.toLocaleString()}</td>
                  <td className={`px-6 py-4 font-bold ${e.type === 'EXPENSE' ? 'text-red-500' : 'text-slate-900'}`}>
                    {e.type === 'EXPENSE' ? '-' : ''}{e.amount.toLocaleString()} FCFA
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-400 hover:text-blue-600">Modifier</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Finance;
