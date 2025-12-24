
import React, { useState, useRef, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Car, 
  Bus, 
  Bike, 
  ShieldCheck, 
  Wrench,
  Camera,
  Edit2,
  X,
  Save,
  Trash2,
  Upload,
  Link as LinkIcon,
  AlertTriangle,
  Filter,
  Maximize2,
  MoveVertical,
  History,
  Gauge
} from 'lucide-react';
import { MOCK_VEHICLES } from '../constants';
import { VehicleStatus, VehicleType, Vehicle } from '../types';

const Fleet: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [vehicles, setVehicles] = useState<Vehicle[]>(MOCK_VEHICLES);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Compute stats for filters
  const typeStats = useMemo(() => {
    const stats: Record<string, number> = { All: vehicles.length };
    Object.values(VehicleType).forEach(type => {
      stats[type] = vehicles.filter(v => v.type === type).length;
    });
    return stats;
  }, [vehicles]);

  const statusStats = useMemo(() => {
    const stats: Record<string, number> = { All: vehicles.length };
    Object.values(VehicleStatus).forEach(status => {
      stats[status] = vehicles.filter(v => v.status === status).length;
    });
    return stats;
  }, [vehicles]);

  const filteredVehicles = vehicles.filter(v => {
    const matchesSearch = v.plate.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          v.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || v.type === filterType;
    const matchesStatus = filterStatus === 'All' || v.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleOpenAdd = () => {
    setModalMode('add');
    setEditingVehicle({
      id: `TX-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      plate: '',
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      type: VehicleType.TAXI,
      fuel: 'Essence',
      status: VehicleStatus.ACTIVE,
      insuranceExpiry: '',
      techVisitExpiry: '',
      serviceStartDate: new Date().toISOString().split('T')[0],
      mileage: 0,
      performanceOk: true,
      photoUrl: '',
      width: 0,
      height: 0
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (vehicle: Vehicle) => {
    setModalMode('edit');
    setEditingVehicle({ ...vehicle });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingVehicle) {
      if (modalMode === 'edit') {
        setVehicles(prev => prev.map(v => v.id === editingVehicle.id ? editingVehicle : v));
      } else {
        setVehicles(prev => [editingVehicle, ...prev]);
      }
      setIsModalOpen(false);
      setEditingVehicle(null);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce véhicule de la flotte MBS ?")) {
      setVehicles(prev => prev.filter(v => v.id !== id));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingVehicle) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingVehicle({ ...editingVehicle, photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Gestion de la Flotte</h2>
          <p className="text-slate-500 font-medium">Contrôlez et filtrez vos {vehicles.length} véhicules en temps réel.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black transition-all shadow-xl shadow-blue-100 hover:shadow-blue-200 active:scale-95 uppercase tracking-widest text-xs"
        >
          <Plus size={20} />
          <span>Ajouter au parc</span>
        </button>
      </div>

      {/* Filters & Search Container */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
        <div className="flex flex-col xl:flex-row gap-8">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Rechercher une immatriculation, marque ou modèle..."
              className="w-full pl-14 pr-4 py-4.5 rounded-[1.5rem] border border-slate-100 bg-slate-50/50 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all font-bold text-slate-700 placeholder:text-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-8 shrink-0">
            {/* Type Filters */}
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Filtre par Type</label>
              <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
                {['All', ...Object.values(VehicleType)].map(type => (
                  <button 
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-5 py-3 rounded-2xl text-xs font-bold border transition-all whitespace-nowrap flex items-center gap-3 ${
                      filterType === type 
                      ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-105' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{type === 'All' ? 'Tous' : type}</span>
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
                      filterType === type ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {typeStats[type]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Status Filters */}
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Filtre par État</label>
              <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
                {['All', ...Object.values(VehicleStatus)].map(status => (
                  <button 
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-5 py-3 rounded-2xl text-xs font-bold border transition-all whitespace-nowrap flex items-center gap-3 ${
                      filterStatus === status 
                      ? (status === VehicleStatus.ACTIVE ? 'bg-green-600 border-green-600 text-white shadow-lg scale-105' : 
                         status === VehicleStatus.MAINTENANCE ? 'bg-orange-500 border-orange-500 text-white shadow-lg scale-105' : 
                         status === VehicleStatus.OUT_OF_SERVICE ? 'bg-red-600 border-red-600 text-white shadow-lg scale-105' : 
                         'bg-slate-900 border-slate-900 text-white shadow-lg scale-105')
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {status !== 'All' && (
                      <div className={`w-2 h-2 rounded-full ${
                        status === VehicleStatus.ACTIVE ? (filterStatus === status ? 'bg-white' : 'bg-green-500') :
                        status === VehicleStatus.MAINTENANCE ? (filterStatus === status ? 'bg-white' : 'bg-orange-500') :
                        (filterStatus === status ? 'bg-white' : 'bg-red-500')
                      }`} />
                    )}
                    <span>{status === 'All' ? 'Tous' : status}</span>
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
                      filterStatus === status ? 'bg-black/10 text-white' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {statusStats[status]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Header Info */}
      <div className="flex items-center justify-between px-4">
        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
          Affichage de <span className="text-slate-900">{filteredVehicles.length}</span> véhicule(s)
        </p>
        {(filterType !== 'All' || filterStatus !== 'All' || searchTerm !== '') && (
          <button 
            onClick={() => {setFilterType('All'); setFilterStatus('All'); setSearchTerm('');}}
            className="flex items-center gap-2 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest transition-colors"
          >
            <Filter size={14} />
            Réinitialiser
          </button>
        )}
      </div>

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredVehicles.map(v => (
          <div key={v.id} className="bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col group transition-all hover:shadow-2xl hover:border-blue-100">
            {/* Image Section */}
            <div className="relative h-64 bg-slate-100 overflow-hidden">
              {v.photoUrl ? (
                <img 
                  src={v.photoUrl} 
                  alt={v.plate}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 text-slate-200">
                  <Car size={64} strokeWidth={1} />
                  <span className="text-[10px] font-black uppercase mt-4 opacity-50">Aucun visuel</span>
                </div>
              )}
              
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <div className={`px-4 py-1.5 rounded-xl backdrop-blur-md border border-white/20 shadow-lg flex items-center gap-2 font-black text-[10px] uppercase tracking-wider text-white ${
                  v.type === VehicleType.TAXI ? 'bg-yellow-500/80' :
                  v.type === VehicleType.VIP ? 'bg-slate-900/80' :
                  v.type === VehicleType.BUS ? 'bg-blue-600/80' : 'bg-orange-500/80'
                }`}>
                  {v.type === VehicleType.TAXI && <Car size={14} />}
                  {v.type === VehicleType.VIP && <ShieldCheck size={14} />}
                  {v.type === VehicleType.BUS && <Bus size={14} />}
                  {v.type === VehicleType.MOTO && <Bike size={14} />}
                  {v.type}
                </div>
              </div>

              <div className="absolute top-6 right-6">
                <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase backdrop-blur-md shadow-lg border border-white/30 text-white ${
                  v.status === VehicleStatus.ACTIVE ? 'bg-green-500/90' : 
                  v.status === VehicleStatus.MAINTENANCE ? 'bg-orange-500/90' : 'bg-red-500/90'
                }`}>
                  {v.status}
                </span>
              </div>

              {/* Quick Actions Hover */}
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button 
                  onClick={() => handleOpenEdit(v)}
                  className="bg-white text-slate-900 p-4 rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-2xl"
                >
                  <Edit2 size={20} />
                </button>
                <button 
                  onClick={() => handleDelete(v.id)}
                  className="bg-white text-red-600 p-4 rounded-2xl hover:bg-red-600 hover:text-white transition-all transform hover:scale-110 shadow-2xl"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-black text-slate-900 text-3xl tracking-tighter">{v.plate}</h4>
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-1">{v.brand} {v.model}</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] uppercase text-slate-400 font-black tracking-widest">Compteur</p>
                   <p className="text-2xl font-black text-blue-600 tabular-nums leading-none mt-1">
                     {v.mileage.toLocaleString()} <span className="text-xs font-bold text-slate-300">KM</span>
                   </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-50">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase text-slate-400 font-black tracking-widest">Assurance</p>
                  <p className={`text-sm font-bold ${new Date(v.insuranceExpiry) < new Date() ? 'text-red-500 animate-pulse' : 'text-slate-700'}`}>
                    {v.insuranceExpiry}
                  </p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-[10px] uppercase text-slate-400 font-black tracking-widest">Visite Tech.</p>
                  <p className="text-sm font-bold text-slate-700">{v.techVisitExpiry}</p>
                </div>
              </div>

              {!v.performanceOk && (
                <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-4 alert-pulse">
                  <AlertTriangle size={20} className="text-red-500 shrink-0" />
                  <p className="text-xs text-red-700 font-bold leading-tight">{v.performanceIssue || 'Anomalie détectée'}</p>
                </div>
              )}

              <button className="w-full py-4 rounded-2xl bg-slate-50 text-slate-500 font-black text-[10px] uppercase tracking-widest hover:bg-blue-50 hover:text-blue-600 transition-all flex items-center justify-center gap-2">
                <Wrench size={16} />
                Accéder au carnet d'entretien
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal is same as provided but ensures 'Kilométrage actuel' logic from previous prompt remains */}
      {isModalOpen && editingVehicle && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-[3.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-slideUp">
            <div className="p-10 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-black text-slate-900 text-3xl tracking-tight">
                  {modalMode === 'add' ? 'Intégration Flotte' : 'Détails Véhicule'}
                </h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Réf interne: {editingVehicle.id}</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-4 text-slate-300 hover:text-slate-900 transition-all"><X size={32} /></button>
            </div>

            <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto scrollbar-hide">
              {/* Photo Input (simplified for brevty as already in prompt but ensuring it exists) */}
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Photo ou URL du visuel</label>
                <div className="flex gap-4">
                   <input 
                    type="text" 
                    placeholder="Lien de l'image..."
                    className="flex-1 px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold"
                    value={editingVehicle.photoUrl || ''}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, photoUrl: e.target.value })}
                  />
                  <button onClick={() => fileInputRef.current?.click()} className="p-4 bg-slate-100 rounded-2xl text-slate-600 hover:bg-slate-200"><Camera size={24} /></button>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Immatriculation</label>
                  <input 
                    type="text" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-black text-xl uppercase tracking-widest"
                    value={editingVehicle.plate}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, plate: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Kilométrage actuel (KM)</label>
                  <input 
                    type="number" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-black text-xl tabular-nums"
                    value={editingVehicle.mileage}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, mileage: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Type</label>
                  <select 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold bg-white"
                    value={editingVehicle.type}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, type: e.target.value as VehicleType })}
                  >
                    {Object.values(VehicleType).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">État</label>
                  <select 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold bg-white"
                    value={editingVehicle.status}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, status: e.target.value as VehicleStatus })}
                  >
                    {Object.values(VehicleStatus).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Carburant</label>
                  <select 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold bg-white"
                    value={editingVehicle.fuel}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, fuel: e.target.value as any })}
                  >
                    <option value="Essence">Essence</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electrique">Électrique</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Expiration Assurance</label>
                  <input 
                    type="date" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold"
                    value={editingVehicle.insuranceExpiry}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, insuranceExpiry: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Visite Technique</label>
                  <input 
                    type="date" 
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold"
                    value={editingVehicle.techVisitExpiry}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, techVisitExpiry: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="p-10 bg-slate-50 flex gap-4">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-5 rounded-3xl border border-slate-200 font-black text-slate-500 hover:bg-white uppercase tracking-widest text-xs">Annuler</button>
              <button onClick={handleSave} className="flex-[2] py-5 rounded-3xl bg-blue-600 text-white font-black hover:bg-blue-700 shadow-xl shadow-blue-100 flex items-center justify-center gap-3 uppercase tracking-widest text-xs">
                <Save size={20} />
                Sauvegarder les modifications
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fleet;
