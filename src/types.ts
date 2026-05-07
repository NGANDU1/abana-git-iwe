export interface Bin {
  id: string;
  location: { lat: number; lng: number };
  fillLevel: number;
  type: 'recycling' | 'organic' | 'general';
  lastServiced: string;
  status: 'normal' | 'alert';
}

export interface Truck {
  id: string;
  status: 'active' | 'maintenance' | 'idle';
  location: { lat: number; lng: number };
  capacity: number;
  driver: string;
}

export interface Stats {
  totalWasteCollected: number;
  recyclingRate: number;
  activeTrucks: number;
  pendingAlerts: number;
}
