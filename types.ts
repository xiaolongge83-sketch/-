
export enum OrderStatus {
  PENDING = 'PENDING',
  QUOTED = 'QUOTED',
  CONTACTED = 'CONTACTED',
  COMPLETED = 'COMPLETED'
}

export interface ConfigInfo {
  cpu: string;
  motherboard: string;
  gpu: string;
  ram: string;
  storage: string;
  power: string;
  case: string;
  cooling: string;
}

export interface LocationData {
  latitude?: number;
  longitude?: number;
  displayName?: string;
  mapsUri?: string;
}

export interface AppointmentInfo {
  address: string;
  serviceTime: string;
  contact: string;
  agreed: boolean;
  location?: LocationData;
}

export interface ConsultationOrder {
  id: string;
  partsInfo: ConfigInfo;
  images: string[];
  priceRange?: string; // 变为可选，由人工后续填写
  serviceType?: string; // 变为可选
  appointment: AppointmentInfo;
  status: OrderStatus;
  createTime: number;
}
