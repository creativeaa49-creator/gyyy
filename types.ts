
export enum MapCategory {
  SIMULATOR = 'Simulator',
  REALISTIC = 'Realistic',
  LOW_POLY = 'Low Poly',
  OBBY = 'Obby',
  HORROR = 'Horror',
  CITY = 'City/RP'
}

export type ServiceType = 'Building' | 'Scripting' | 'GUI Design' | 'Paket Lengkap';

export interface MapPackage {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  recommendedFor: MapCategory[];
}

export interface OrderDetails {
  customerName: string;
  robloxId: string;
  discordId: string;
  mapType: MapCategory;
  serviceType?: ServiceType;
  packageId: string;
  budget: number;
  description: string;
  paymentMethod?: string;
  queueNumber?: number;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  image: string;
  category: string;
  description: string;
}

export interface Ticket {
  id: string;
  status: 'Queue' | 'In Progress' | 'Belum Lunas' | 'Belum DP' | 'Completed';
  projectName: string;
  customerName: string;
  date: string;
  progress: number; // 0 to 100
  devNote?: string;
}

export interface PortfolioProject {
  id: number;
  title: string;
  image: string;
  category: MapCategory;
  tags: string[];
  description: string;
  stats: {
    parts: string;
    size: string;
    time: string;
  };
  clientReview?: string;
}

export type View = 'home' | 'portfolio' | 'catalog' | 'tickets' | 'admin' | 'discord';
