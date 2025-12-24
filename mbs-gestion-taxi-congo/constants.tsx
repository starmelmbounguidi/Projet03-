
import React from 'react';
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  MapPin, 
  DollarSign, 
  Wrench, 
  BarChart3, 
  Settings, 
  Bell, 
  LogOut,
  Calculator,
  MessageCircle,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { Vehicle, VehicleType, VehicleStatus, Driver } from './types';

export const APP_NAME = "MBS GESTION TAXI CONGO";
export const BOSS_NAME = "Starmel Bikinda Lugel";

export const NAVIGATION = [
  { name: 'Tableau de bord', icon: <LayoutDashboard size={20} />, path: 'dashboard' },
  { name: 'Véhicules', icon: <Car size={20} />, path: 'fleet' },
  { name: 'Chauffeurs', icon: <Users size={20} />, path: 'drivers' },
  { name: 'Courses', icon: <MapPin size={20} />, path: 'trips' },
  { name: 'Finance', icon: <DollarSign size={20} />, path: 'finance' },
  { name: 'Maintenance', icon: <Wrench size={20} />, path: 'maintenance' },
  { name: 'Statistiques', icon: <BarChart3 size={20} />, path: 'reports' },
  { name: 'Paramètres', icon: <Settings size={20} />, path: 'settings' },
];

export const MOCK_VEHICLES: Vehicle[] = [
  { 
    id: 'TX-001', 
    plate: 'CONGO-1234', 
    brand: 'Toyota', 
    model: 'Corolla', 
    year: 2022, 
    type: VehicleType.TAXI, 
    fuel: 'Essence', 
    status: VehicleStatus.ACTIVE, 
    insuranceExpiry: '2024-05-15', 
    techVisitExpiry: '2024-06-20', 
    serviceStartDate: '2022-03-01', 
    mileage: 45000, 
    performanceOk: true,
    photoUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=400',
    width: 1775,
    height: 1435
  },
  { 
    id: 'VIP-002', 
    plate: 'BRAZZA-5678', 
    brand: 'Mercedes', 
    model: 'C-Class', 
    year: 2023, 
    type: VehicleType.VIP, 
    fuel: 'Diesel', 
    status: VehicleStatus.ACTIVE, 
    insuranceExpiry: '2024-12-01', 
    techVisitExpiry: '2024-11-15', 
    serviceStartDate: '2023-01-15', 
    mileage: 12000, 
    performanceOk: true,
    photoUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=400',
    width: 1810,
    height: 1442
  },
  { 
    id: 'MOTO-003', 
    plate: 'PNC-9012', 
    brand: 'Yamaha', 
    model: 'Crux', 
    year: 2021, 
    type: VehicleType.MOTO, 
    fuel: 'Essence', 
    status: VehicleStatus.MAINTENANCE, 
    insuranceExpiry: '2023-12-30', 
    techVisitExpiry: '2024-01-15', 
    serviceStartDate: '2021-06-10', 
    mileage: 15000, 
    performanceOk: false, 
    performanceIssue: 'Problème frein',
    photoUrl: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=400',
    width: 735,
    height: 1035
  },
];

export const MOCK_DRIVERS: Driver[] = [
  { 
    id: 'CH-001', 
    fullName: 'Jean Kabamba', 
    licenseNumber: 'LK-9988', 
    licenseExpiry: '2024-08-20', 
    status: 'Actif', 
    alcoholStatus: 'OK', 
    hiringDate: '2023-01-10', 
    phone: '+242 06 123 4567', 
    contractType: 'CDI',
    debt: 15000,
    dailyTarget: 16000,
    currentBalance: 8000,
    comments: 'Chauffeur ponctuel, mais versement parfois partiel.'
  },
  { 
    id: 'CH-002', 
    fullName: 'Pierre Makosso', 
    licenseNumber: 'LK-5544', 
    licenseExpiry: '2023-11-20', 
    status: 'Suspendu', 
    alcoholStatus: 'NON', 
    hiringDate: '2023-05-15', 
    phone: '+242 05 987 6543', 
    contractType: 'CDD',
    debt: 45000,
    dailyTarget: 16000,
    currentBalance: 0,
    comments: 'En attente de régularisation suite à suspension.'
  },
];

export const DRIVER_COMMISSION = 0.25; // 25%
