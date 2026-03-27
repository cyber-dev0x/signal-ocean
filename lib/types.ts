export type SignalStatus = 'emerging' | 'rising' | 'dominant' | 'fading' | 'dormant';

export interface Signal {
  id: string;
  name: string;
  description: string;
  category: string;
  status: SignalStatus;
  energy: number; // 0-100
  momentum: number; // -100 to 100
  participants: number;
  createdAt: string;
  updatedAt: string;
  color: string;
  size: number; // 1-5
  x: number; // 0-100 percent
  y: number; // 0-100 percent
  relatedSignals: string[];
  momentumHistory: { timestamp: string; value: number }[];
  tags: string[];
  creator: string;
}

export interface CreateSignalInput {
  name: string;
  description: string;
  category: string;
  tags: string[];
}
