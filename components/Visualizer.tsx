import React from 'react';
import { SimulationStep, UserInput } from '../types';
import { Lock, Server, ShieldCheck, Database, Key, Cpu, EyeOff } from 'lucide-react';

interface VisualizerProps {
  step: SimulationStep;
  inputs: UserInput | null;
  result: boolean | null;
}

export const Visualizer: React.FC<VisualizerProps> = ({ step, inputs, result }) => {
  
  const isEncrypting = step === 'ENCRYPTING';
  const isProcessing = step === 'PROCESSING';
  const isDecrypting = step === 'DECRYPTING';
  const isFinished = step === 'FINISHED';
  const isIdle = step === 'IDLE';

  // Fallback for display if no inputs yet
  const displaySalary = inputs ? inputs.salary.toFixed(1) : '----';
  const displayScore = inputs ? inputs.creditScore.toFixed(1) : '---';

  return (
    <div className="h-full flex flex-col bg-gray-900/50 border border-gray-700 rounded-lg p-6 relative glow-border overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>
      
      <h2 className="text-xl text-center text-green-400 font-bold mb-8 md:mb-12 tracking-widest uppercase glow-text">
        Architecture Visualization
      </h2>

      <div className="flex flex-1 flex-col md:flex-row justify-between items-center px-4 md:px-8 relative gap-8 md:gap-0">
        
        {/* CLIENT SIDE */}
        <div className={`w-full md:w-auto flex flex-col items-center p-4 md:p-6 border-2 transition-all duration-500 rounded-xl bg-black/40 z-10 ${isFinished ? 'border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'border-blue-500/50'}`}>
          <div className="text-blue-400 mb-2 font-bold tracking-widest text-xs md:text-sm">CLIENT (Browser)</div>
          <div className="relative">
             <Database size={48} className="text-blue-500 md:w-16 md:h-16" />
             <Key size={20} className="absolute -bottom-2 -right-2 text-yellow-400 md:w-6 md:h-6" />
          </div>
          
          <div className="mt-4 space-y-2 font-mono text-xs md:text-sm min-h-[60px] w-full text-center md:text-left">
            {!isDecrypting && !isFinished && (
                <>
                <div className="flex items-center justify-between gap-4">
                <span className="text-gray-400">Salary:</span>
                <span className="text-white">{displaySalary}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                <span className="text-gray-400">Score:</span>
                <span className="text-white">{displayScore}</span>
                </div>
                </>
            )}
            
            {(isDecrypting || isFinished) && result !== null && (
               <div className={`mt-2 pt-2 border-t border-gray-700 font-bold animate-pulse text-center ${result ? 'text-green-400' : 'text-red-500'}`}>
                 RESULT: {result ? 'APPROVED' : 'REJECTED'}
               </div>
            )}
          </div>
        </div>

        {/* CONNECTION LINES & ANIMATIONS (Desktop Only mostly) */}
        <div className="hidden md:block flex-1 mx-4 relative h-2 bg-gray-800 rounded-full overflow-hidden">
          {/* Data moving Right (Encrypt) */}
          {(isEncrypting) && (
             <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-blue-500 to-transparent blur-sm animate-[moveRight_1.5s_linear_infinite]" />
          )}
          {/* Data moving Left (Decrypt) */}
          {(isDecrypting) && (
             <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-green-500 to-transparent blur-sm animate-[moveLeft_1.5s_linear_infinite]" />
          )}
        </div>

        {/* SERVER SIDE */}
        <div className={`w-full md:w-auto flex flex-col items-center p-4 md:p-6 border-2 transition-all duration-500 rounded-xl bg-black/40 z-10 ${isProcessing ? 'border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.3)]' : 'border-red-500/30'}`}>
          <div className="text-red-400 mb-2 font-bold tracking-widest text-xs md:text-sm">CLOUD (Untrusted)</div>
          <div className="relative">
             <Server size={48} className={`md:w-16 md:h-16 ${isProcessing ? 'text-yellow-500 animate-pulse' : 'text-red-500/50'}`} />
             {isProcessing ? (
                 <Cpu size={20} className="absolute -bottom-2 -right-2 text-white animate-spin md:w-6 md:h-6" />
             ) : (
                 <EyeOff size={20} className="absolute -bottom-2 -right-2 text-gray-500 md:w-6 md:h-6" />
             )}
          </div>
          
          <div className="mt-4 space-y-2 font-mono text-xs text-center min-h-[60px] w-full md:w-48 flex items-center justify-center">
             {isIdle && <span className="text-gray-600">Idle</span>}
             
             {isEncrypting && (
                 <div className="text-blue-300 animate-pulse">
                     Receiving Stream...
                 </div>
             )}

             {isProcessing && (
                <div className="flex flex-col items-center">
                    <span className="text-yellow-500/70 text-[10px] uppercase mb-1">Server View (Ciphertext)</span>
                    <div className="text-yellow-500 break-all font-matrix text-[10px] leading-3 bg-black/50 p-1 rounded border border-yellow-900/50">
                    0x8F2A...1B9<br/>
                    0x7C3D...9A2
                    </div>
                </div>
             )}
             
             {(isDecrypting || isFinished) && <span className="text-gray-500">Processed Blindly.</span>}
          </div>
        </div>

      </div>

      {/* Security Status Badge */}
      <div className="absolute bottom-6 left-0 w-full flex justify-center">
         <div className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-500 ${isProcessing ? 'bg-yellow-900/20 border-yellow-500 text-yellow-500' : 'bg-green-900/20 border-green-500 text-green-500'}`}>
            {isProcessing ? <Lock size={16} /> : <ShieldCheck size={16} />}
            <span className="font-bold text-xs md:text-sm tracking-widest">
              {isProcessing ? 'COMPUTING ON ENCRYPTED DATA' : 'END-TO-END ENCRYPTION ACTIVE'}
            </span>
         </div>
      </div>
      
      {/* CSS for custom keyframes not in Tailwind by default */}
      <style>{`
        @keyframes moveRight {
          0% { left: -20%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @keyframes moveLeft {
          0% { right: -20%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { right: 100%; opacity: 0; }
        }
        .font-matrix {
            text-shadow: 0px 0px 2px rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
};
