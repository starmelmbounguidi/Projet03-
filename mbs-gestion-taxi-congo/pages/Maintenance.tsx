
import React from 'react';
import { Wrench, Calendar, DollarSign, User, AlertCircle, CheckCircle } from 'lucide-react';

const Maintenance: React.FC = () => {
  const tasks = [
    { id: 'MT-01', vehicle: 'TAXI-001', type: 'Vidange & Filtres', date: '2024-05-10', cost: 35000, tech: 'Mécano John', status: 'Terminé' },
    { id: 'MT-02', vehicle: 'VIP-004', type: 'Révision Climatisation', date: '2024-05-18', cost: 45000, tech: 'Élec Paul', status: 'Planifié' },
    { id: 'MT-03', vehicle: 'MOTO-003', type: 'Kit Chaîne', date: '2024-05-12', cost: 12000, tech: 'Mécano John', status: 'En Cours' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Maintenance & Entretien</h2>
          <p className="text-slate-500">Suivez les réparations et planifiez les visites techniques.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
          Nouvelle Intervention
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 text-sm font-bold uppercase mb-4">Interventions ce mois</h3>
          <p className="text-3xl font-bold text-slate-900">24</p>
          <div className="mt-4 flex items-center text-xs text-green-600">
            <CheckCircle size={14} className="mr-1" />
            18 Terminées
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 text-sm font-bold uppercase mb-4">Coût Total Maintenance</h3>
          <p className="text-3xl font-bold text-slate-900">850,000 FCFA</p>
          <div className="mt-4 flex items-center text-xs text-slate-500">
            Moyenne de 35,000 / véhicule
          </div>
        </div>
        <div className="bg-red-50 p-6 rounded-xl border border-red-100 shadow-sm alert-pulse">
          <h3 className="text-red-800 text-sm font-bold uppercase mb-4">Véhicules Immobilisés</h3>
          <p className="text-3xl font-bold text-red-600">3</p>
          <div className="mt-4 flex items-center text-xs text-red-500 font-bold">
            <AlertCircle size={14} className="mr-1" />
            Urgent: MOTO-003 en attente de pièces
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="p-4 border-b border-slate-100">
          <h4 className="font-bold text-slate-800">Historique des Travaux</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Véhicule</th>
                <th className="px-6 py-3">Type d'Intervention</th>
                <th className="px-6 py-3">Technicien</th>
                <th className="px-6 py-3">Coût</th>
                <th className="px-6 py-3">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {tasks.map(t => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-xs">{t.id}</td>
                  <td className="px-6 py-4 font-bold">{t.vehicle}</td>
                  <td className="px-6 py-4">{t.type}</td>
                  <td className="px-6 py-4 flex items-center gap-2">
                    <User size={14} className="text-slate-400" />
                    {t.tech}
                  </td>
                  <td className="px-6 py-4 font-semibold">{t.cost.toLocaleString()} FCFA</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      t.status === 'Terminé' ? 'bg-green-100 text-green-700' : 
                      t.status === 'En Cours' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {t.status}
                    </span>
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

export default Maintenance;
