
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  DISPATCH = 'DISPATCH',
  DRIVER = 'DRIVER',
  CLIENT = 'CLIENT'
}

export enum VehicleType {
  TAXI = 'Taxi',
  VIP = 'VIP',
  MOTO = 'Moto',
  BUS = 'Bus'
}

export enum VehicleStatus {
  ACTIVE = 'Actif',
  MAINTENANCE = 'Maintenance',
  OUT_OF_SERVICE = 'Hors service'
}

export interface Vehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  type: VehicleType;
  fuel: 'Essence' | 'Diesel' | 'Electrique';
  status: VehicleStatus;
  insuranceExpiry: string;
  techVisitExpiry: string;
  serviceStartDate: string; 
  mileage: number;
  performanceOk: boolean;
  performanceIssue?: string;
  photoUrl?: string;
  width?: number; // Largeur du véhicule
  height?: number; // Hauteur du véhicule
}

export interface Driver {
  id: string;
  fullName: string;
  licenseNumber: string;
  licenseExpiry: string;
  assignedTaxiId?: string;
  status: 'Actif' | 'Suspendu';
  alcoholStatus: 'OK' | 'NON';
  hiringDate: string;
  phone: string;
  contractType: string;
  debt: number;           // Dette accumulée
  dailyTarget: number;    // Versement journalier attendu
  currentBalance: number; // Somme déjà versée pour la période en cours
  comments: string;       // Commentaires / Observations
}

export interface Trip {
  id: string;
  date: string;
  driverId: string;
  taxiId: string;
  amount: number;
  paymentMode: 'Espèces' | 'Mobile Money' | 'Carte';
  status: 'Terminée' | 'En cours' | 'Annulée';
}

export interface FinancialEntry {
  id: string;
  date: string;
  type: 'REVENUE' | 'EXPENSE' | 'DRIVER_PAYMENT' | 'LOSS';
  category: string;
  amount: number;
  description: string;
  relatedId?: string; // ID of driver or taxi
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
}
