
import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Globe, 
  Bell, 
  Lock, 
  Database,
  Volume2,
  DollarSign
} from 'lucide-react';
import { voiceService } from '../services/VoiceService';

const Settings: React.FC = () => {
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const toggleVoice = () => {
    const newVal = !voiceEnabled;
    setVoiceEnabled(newVal);
    voiceService.setEnabled(newVal);
    if (newVal) {
      voiceService.announce("Alertes vocales activées.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Paramètres Système</h2>
        <p className="text-slate-500">Configurez votre plateforme MBS GESTION TAXI.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <Globe size={20} className="text-blue-500" /> Général
          </h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700">Nom de la Société</label>
              <input type="text" defaultValue="MBS GESTION TAXI CONGO" className="w-full px-4 py-2 rounded-lg border border-slate-200 bg-slate-50" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700">Devise Principale</label>
              <select className="w-full px-4 py-2 rounded-lg border border-slate-200 bg-slate-50">
                <option>FCFA (XAF)</option>
                <option>Euro (EUR)</option>
                <option>Dollar (USD)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <Volume2 size={20} className="text-orange-500" /> Notifications & Voix
          </h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-800">Système Vocal Intelligent</p>
              <p className="text-sm text-slate-500">Activer les alertes vocales pour Boss Starmel.</p>
            </div>
            <button 
              onClick={toggleVoice}
              className={`w-12 h-6 rounded-full transition-colors relative ${voiceEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${voiceEnabled ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between border-t border-slate-50 pt-4">
            <div>
              <p className="font-semibold text-slate-800">Alertes SMS</p>
              <p className="text-sm text-slate-500">Envoyer des SMS automatiques aux chauffeurs pour les impayés.</p>
            </div>
            <button className="w-12 h-6 bg-slate-300 rounded-full relative">
              <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <DollarSign size={20} className="text-green-500" /> Commission Chauffeur
          </h3>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4">
            <input type="number" defaultValue="25" className="w-24 px-4 py-2 rounded-lg border border-slate-200 bg-slate-50 font-bold" />
            <span className="font-bold text-slate-700">%</span>
            <p className="text-sm text-slate-500">Calcul automatique sur chaque course dispatcher.</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button className="px-6 py-2 rounded-lg border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-colors">Réinitialiser</button>
        <button className="px-6 py-2 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-md shadow-blue-100 transition-colors">Enregistrer les Modifications</button>
      </div>
    </div>
  );
};

export default Settings;
