export type BoxSize = 'small' | 'medium' | 'large';

export interface PackageItem {
  id: string;
  size: BoxSize;
  heightCm: number;
  widthCm: number;
  weightKg: number;
  label: string;
  xPosition: number; // 0 to 100 percentage along main belt
  yPosition: number; // offset on belt
  status: 'moving_main' | 'diverting_small' | 'diverting_medium' | 'stored_main' | 'stored_small' | 'stored_medium';
  divertProgress?: number; // 0 to 100 percentage along lateral belt
  timestamp: number;
}

export interface SystemStats {
  totalProcessed: number;
  smallCount: number;
  mediumCount: number;
  largeCount: number;
  avgProcessTimeMs: number;
  systemEfficiency: number;
  activeErrors: number;
}

export interface ComponentSpec {
  id: string;
  name: string;
  category: 'Actuador' | 'Sensor' | 'Estructura' | 'Control' | 'Potencia' | 'Tracción';
  shortDesc: string;
  fullDesc: string;
  techSpecs: { label: string; value: string }[];
  roleInSystem: string;
  iconName: string;
  tag: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  componentUsed: string;
  sensorType: string;
  actionDetail: string;
  highlightColor: string;
}
