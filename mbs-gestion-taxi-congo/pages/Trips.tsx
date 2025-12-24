
import React from 'react';
import { MapPin, Clock, User, Car, CheckCircle, XCircle } from 'lucide-react';

const Trips: React.FC = () => {
  const trips = [
    { id: 'T-881', client: 'Alice M.', driver: 'Jean K.', taxi: 'TAXI-001', from: 'Aeroport Maya-Maya', to: 'Poto-Poto', status: 'En cours', price: 5000 },
    { id: 'T-882', client: 'SNC Ltd', driver: 'Pierre M.', taxi: 'VIP-002', from: 'Centre Ville', to: 'Djiri', status: 'Terminée', price: 15000 },
    { id: 'T-883', client: 'Inconnu', driver: 'Paul S.', taxi: 'MOTO-005', from: 'Marché Total', to: 'Moungali', status: 'Annulée', price: 1000 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Suivi des Courses</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">Dispatcher une Course</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.map(trip => (
          <div key={trip.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-slate-100 px-2 py-1 rounded text-[10px] font-mono font-bold">#{trip.id}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                trip.status === 'Terminée' ? 'bg-green-100 text-green-700' : 
                trip.status === 'En cours' ? 'bg-blue-100 text-blue-700 animate-pulse' : 'bg-red-100 text-red-700'
              }`}>
                {trip.status}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <div className="w-0.5 h-6 bg-slate-200 my-1"></div>
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-semibold text-slate-800 leading-none mb-4">{trip.from}</p>
                  <p className="font-semibold text-slate-800 leading-none">{trip.to}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <User size={14} />
                  {trip.client}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Car size={14} />
                  {trip.driver} ({trip.taxi})
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <p className="text-lg font-bold text-slate-900">{trip.price.toLocaleString()} FCFA</p>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50">
                    <CheckCircle size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50">
                    <XCircle size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trips;
