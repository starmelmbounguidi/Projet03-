
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  UserCheck, 
  UserX, 
  Smartphone, 
  ShieldAlert,
  Edit2,
  X,
  Save,
  Trash2,
  User,
  Calendar,
  CreditCard,
  Briefcase,
  AlertCircle,
  MessageSquare,
  TrendingDown,
  ArrowRight,
  Calculator,
  Info,
  // Fix: Added missing DollarSign icon import
  DollarSign
} from 'lucide-react';
import { MOCK_DRIVERS } from '../constants';
import { voiceService } from '../services/VoiceService';
import { Driver } from '../types';

const Drivers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [drivers, setDrivers] = useState<Driver[]>(MOCK_DRIVERS);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);

  const filteredDrivers = drivers.filter(d => 
    d.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || d.phone.includes(searchTerm)
  );

  const calculateRemaining = (driver: Driver) => {
    // La somme restante est ce qu'il doit verser aujourd'hui moins ce qu'il a déjà versé
    return Math.max(0, driver.dailyTarget - driver.currentBalance);
  };

  const toggleAlcoholStatus = (id: string, current: string) => {
    const newStatus = current === 'OK' ? 'NON' : 'OK';
    setDrivers(prev => prev.map(d => d.id === id ? { ...d, alcoholStatus: newStatus as 'OK' | 'NON' } : d));
    
    if (newStatus === 'NON') {
      voiceService.announce(`Alerte de sécurité! Le chauffeur avec l'identifiant ${id} a un statut d'alcoolémie non conforme.`);
    } else {
      voiceService.announce(`Statut d'alcoolémie validé pour le chauffeur ${id}.`);
    }
  };

  const handleOpenAdd = () => {
    setModalMode('add');
    setEditingDriver({
      id: `CH-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      fullName: '',
      licenseNumber: '',
      licenseExpiry: '',
      status: 'Actif',
      alcoholStatus: 'OK',
      hiringDate: new Date().toISOString().split('T')[0],
      phone: '',
      contractType: 'CDI',
      debt: 0,
      dailyTarget: 16000,
      currentBalance: 0,
      comments: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (driver: Driver) => {
    setModalMode('edit');
    setEditingDriver({ ...driver });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingDriver) {
      if (modalMode === 'edit') {
        setDrivers(prev => prev.map(d => d.id === editingDriver.id ? editingDriver : d));
        voiceService.announce(`Les informations de ${editingDriver.fullName} ont été mises à jour.`);
      } else {
        setDrivers(prev => [editingDriver, ...prev]);
        voiceService.announce(`Nouveau chauffeur ${editingDriver.fullName} ajouté avec succès.`);
      }
      setIsModalOpen(false);
      setEditingDriver(null);
    }
  };

  const handleDelete = (id: string) => {
    const driver = drivers.find(d => d.id === id);
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${driver?.fullName} ?`)) {
      setDrivers(prev => prev.filter(d => d.id !== id));
      voiceService.announce(`Chauffeur supprimé.`);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Gestion des Chauffeurs</h2>
          <p className="text-slate-500 font-medium">Suivi des performances, des dettes et de la sécurité.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 active:scale-95"
        >
          <Plus size={20} />
          <span>Ajouter un Chauffeur</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Rechercher par nom ou téléphone..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-100 bg-slate-50/50 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all font-medium text-slate-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Drivers List */}
      <div className="grid grid-cols-1 gap-8">
        {filteredDrivers.map(d => (
          <div key={d.id} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col xl:flex-row transition-all hover:shadow-2xl hover:border-blue-100 group">
            {/* Profil Section */}
            <div className="p-8 xl:w-80 bg-slate-50 border-r border-slate-100 flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <div className="w-32 h-32 rounded-[2.5rem] bg-white shadow-xl overflow-hidden border-4 border-white group-hover:scale-105 transition-transform duration-500">
                  <img 
                    src={`https://picsum.photos/seed/${d.id}/200/200`} 
                    alt={d.fullName} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className={`absolute -bottom-1 -right-1 p-2 rounded-2xl shadow-lg border-2 border-white ${d.status === 'Actif' ? 'bg-green-500' : 'bg-red-500'} text-white`}>
                  {d.status === 'Actif' ? <UserCheck size={16} /> : <UserX size={16} />}
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-black text-slate-900 leading-tight">{d.fullName}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">ID: {d.id}</p>
              </div>
              <div className="flex gap-2 w-full">
                <button 
                  onClick={() => handleOpenEdit(d)}
                  className="flex-1 p-3 rounded-xl bg-white text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all border border-slate-200 shadow-sm"
                >
                  <Edit2 size={18} className="mx-auto" />
                </button>
                <button 
                  onClick={() => handleDelete(d.id)}
                  className="flex-1 p-3 rounded-xl bg-white text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all border border-slate-200 shadow-sm"
                >
                  <Trash2 size={18} className="mx-auto" />
                </button>
              </div>
            </div>

            {/* Financial & Info Section */}
            <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
              {/* Infos Contact & Permis */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                    <Smartphone size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Téléphone</p>
                    <p className="text-sm font-bold text-slate-700">{d.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                    <ShieldAlert size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Permis {d.licenseNumber}</p>
                    <p className={`text-sm font-bold ${new Date(d.licenseExpiry) < new Date() ? 'text-red-600 animate-pulse' : 'text-slate-700'}`}>
                      Exp: {d.licenseExpiry}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dettes & Versements (Calcul Automatique) */}
              <div className="space-y-4">
                <div className="bg-slate-900 p-5 rounded-[2rem] text-white shadow-xl relative overflow-hidden group/debt">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full -mr-10 -mt-10 group-hover/debt:scale-150 transition-transform duration-700" />
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Dette Totale Accumulée</p>
                    <TrendingDown size={14} className="text-red-400" />
                  </div>
                  <p className="text-2xl font-black text-red-400 tabular-nums">
                    {d.debt.toLocaleString()} <span className="text-xs">FCFA</span>
                  </p>
                </div>

                <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm border-l-4 border-l-orange-500">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Somme restante (Aujourd'hui)</p>
                    <Calculator size={14} className="text-orange-500" />
                  </div>
                  <div className="flex items-end gap-2">
                    <p className="text-2xl font-black text-slate-900 tabular-nums">
                      {calculateRemaining(d).toLocaleString()}
                    </p>
                    <span className="text-xs font-bold text-slate-400 pb-1">/ {d.dailyTarget.toLocaleString()} FCFA</span>
                  </div>
                  <div className="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-orange-500 h-full transition-all duration-1000" 
                      style={{ width: `${(d.currentBalance / d.dailyTarget) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Commentaires & Sécurité */}
              <div className="space-y-4">
                <div className="bg-blue-50/50 p-5 rounded-[2rem] border border-blue-100/50">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare size={14} className="text-blue-500" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-blue-600">Commentaires & Observations</p>
                  </div>
                  <p className="text-xs text-slate-600 font-medium italic leading-relaxed">
                    "{d.comments || 'Aucune observation particulière.'}"
                  </p>
                </div>

                <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${d.alcoholStatus === 'OK' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500 animate-ping'}`} />
                    <span className="text-xs font-black uppercase tracking-widest text-slate-500">Alcoolémie</span>
                  </div>
                  <button 
                    onClick={() => toggleAlcoholStatus(d.id, d.alcoholStatus)}
                    className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      d.alcoholStatus === 'OK' ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-600 text-white shadow-lg'
                    }`}
                  >
                    Statut: {d.alcoholStatus}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modern Modal for Add / Edit Driver */}
      {isModalOpen && editingDriver && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-slideUp border border-white/20">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-blue-600 text-white rounded-3xl shadow-xl shadow-blue-200">
                  {modalMode === 'add' ? <Plus size={28} /> : <Edit2 size={28} />}
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-2xl">
                    {modalMode === 'add' ? 'Nouveau Dossier Chauffeur' : 'Modifier le Dossier'}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Référence: {editingDriver.id}</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 text-slate-400 hover:text-slate-900 hover:bg-slate-200 rounded-2xl transition-all">
                <X size={32} />
              </button>
            </div>

            <div className="p-10 space-y-8 max-h-[75vh] overflow-y-auto scrollbar-hide">
              {/* Profile Header in Modal */}
              <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                <div className="w-20 h-20 rounded-3xl bg-white border-2 border-white shadow-md overflow-hidden shrink-0">
                  <img src={`https://picsum.photos/seed/${editingDriver.id}/200/200`} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-1">
                  <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Identité du conducteur</label>
                  <input 
                    type="text" 
                    placeholder="Nom Complet"
                    className="w-full bg-transparent border-none p-0 focus:ring-0 font-black text-2xl text-slate-900 placeholder:text-slate-300"
                    value={editingDriver.fullName}
                    onChange={(e) => setEditingDriver({ ...editingDriver, fullName: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Smartphone size={16} /> Téléphone</label>
                  <input 
                    type="text" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold text-slate-800"
                    value={editingDriver.phone}
                    onChange={(e) => setEditingDriver({ ...editingDriver, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Briefcase size={16} /> Contrat</label>
                  <select 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-black text-slate-800 bg-white"
                    value={editingDriver.contractType}
                    onChange={(e) => setEditingDriver({ ...editingDriver, contractType: e.target.value })}
                  >
                    <option value="CDI">CDI</option>
                    <option value="CDD">CDD</option>
                    <option value="Partenaire">Partenaire</option>
                  </select>
                </div>
              </div>

              {/* Financial Section in Modal */}
              <div className="p-8 bg-slate-900 rounded-[2.5rem] space-y-8">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-4 flex items-center gap-2">
                  <DollarSign size={16} className="text-blue-500" /> Paramètres Financiers & Dettes
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-red-400 uppercase tracking-widest">Dette Totale (FCFA)</label>
                    <input 
                      type="number" 
                      className="w-full px-5 py-3 rounded-xl bg-slate-800 border-none text-red-400 font-black focus:ring-2 focus:ring-red-500 outline-none"
                      value={editingDriver.debt}
                      onChange={(e) => setEditingDriver({ ...editingDriver, debt: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Versement Cible (Daily)</label>
                    <input 
                      type="number" 
                      className="w-full px-5 py-3 rounded-xl bg-slate-800 border-none text-blue-400 font-black focus:ring-2 focus:ring-blue-500 outline-none"
                      value={editingDriver.dailyTarget}
                      onChange={(e) => setEditingDriver({ ...editingDriver, dailyTarget: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-green-400 uppercase tracking-widest">Déjà Versé (Auj.)</label>
                    <input 
                      type="number" 
                      className="w-full px-5 py-3 rounded-xl bg-slate-800 border-none text-green-400 font-black focus:ring-2 focus:ring-green-500 outline-none"
                      value={editingDriver.currentBalance}
                      onChange={(e) => setEditingDriver({ ...editingDriver, currentBalance: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center justify-between border border-white/5">
                  <span className="text-xs font-bold text-slate-400">Somme Restante à percevoir :</span>
                  <span className="text-lg font-black text-white">{calculateRemaining(editingDriver).toLocaleString()} FCFA</span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <MessageSquare size={16} className="text-blue-500" /> Commentaires & Observations (Modifiable)
                </label>
                <textarea 
                  rows={3}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none font-medium text-slate-700 bg-slate-50/30 transition-all resize-none"
                  placeholder="Inscrivez ici tout événement lié au chauffeur..."
                  value={editingDriver.comments}
                  onChange={(e) => setEditingDriver({ ...editingDriver, comments: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Numéro Permis</label>
                  <input 
                    type="text" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold text-slate-800 uppercase"
                    value={editingDriver.licenseNumber}
                    onChange={(e) => setEditingDriver({ ...editingDriver, licenseNumber: e.target.value.toUpperCase() })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Expiration Permis</label>
                  <input 
                    type="date" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold text-slate-800"
                    value={editingDriver.licenseExpiry}
                    onChange={(e) => setEditingDriver({ ...editingDriver, licenseExpiry: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="p-10 bg-slate-50 border-t border-slate-100 flex gap-4">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-8 py-5 rounded-3xl border border-slate-200 font-black text-slate-600 hover:bg-white hover:border-slate-300 transition-all uppercase tracking-widest text-xs"
              >
                Annuler
              </button>
              <button 
                onClick={handleSave}
                className="flex-[2] px-8 py-5 rounded-3xl bg-blue-600 text-white font-black hover:bg-blue-700 shadow-2xl shadow-blue-200 flex items-center justify-center gap-3 transition-all active:scale-95 uppercase tracking-widest text-xs"
              >
                <Save size={20} />
                {modalMode === 'add' ? 'Enregistrer Nouveau Chauffeur' : 'Sauvegarder les Changements'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Drivers;
