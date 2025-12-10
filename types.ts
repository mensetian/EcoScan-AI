export enum AppState {
  HOME = 'HOME',
  CAMERA = 'CAMERA',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export type Language = 'es' | 'en';

export interface AnalysisResult {
  text: string;
  groundingChunks?: any[];
  image: string; // Base64
}

export interface LocationData {
  latitude: number;
  longitude: number;
}
