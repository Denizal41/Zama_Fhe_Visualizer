export type SimulationStep = 
  | 'IDLE' 
  | 'INITIALIZING' 
  | 'COMPILING' 
  | 'ENCRYPTING' 
  | 'PROCESSING' 
  | 'DECRYPTING' 
  | 'FINISHED';

export interface LogEntry {
  id: string;
  text: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'system';
  delay?: number;
}

export interface UserInput {
  salary: number;
  creditScore: number;
}
