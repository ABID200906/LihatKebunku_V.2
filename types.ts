export interface MachineInfo {
  machineCode: string;
  machinePassword: string;
  isConnected: boolean;
}

export interface SystemMetrics {
  waterTemp: number;
  phLevel: number;
  waterLevel: number;
  humidity: number;
  fishCount: number;
  plantHealth: string; // "Sehat", "Perlu Nutrisi", etc.
}

export interface ControlsState {
  waterPump: boolean;
  waterPumpSpeed: number; // 0 - 100
  uvLight: boolean;
  uvLightBrightness: number; // 0 - 100
  autoFeeder: boolean;
  feederFrequency: number; // hours (e.g. every 4, 8, 12, 24 hours)
  feederAmount: number; // grams
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'info' | 'success';
  time: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
