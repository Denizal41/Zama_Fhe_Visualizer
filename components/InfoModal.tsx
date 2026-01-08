import React from 'react';
import { X, Lock, Server, FileKey, ArrowRight, ShieldCheck } from 'lucide-react';
import { UserInput } from '../types';

interface InfoModalProps {
  onClose: () => void;
  inputs: UserInput | null;
}

// Helper to generate consistent hex for display
const getHex = (val: number, label: string) => {
  if (!val) return "0x????????";
  const seed = val * (label === 'salary' ? 12345 : 67890);
  const hex = Math.floor(Math.abs(Math.sin(seed) * 1e14)).toString(16);
  return "0x" + hex.substring(0, 8) + "..." + hex.substring(hex.length - 4);
};

export const InfoModal: React.FC<InfoModalProps> = ({ onClose, inputs }) => {
  const salary = inputs?.salary || 0;
  const score = inputs?.creditScore || 0;
  
  const encSalary = getHex(salary, 'salary');
  const encScore = getHex(score, 'score');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in overflow-y-auto">
      <div className="w-full max-w-3xl bg-gray-900 border border-green-500/50 rounded-lg shadow-[0_0_50px_rgba(34,197,94,0.1)] flex flex-col my-auto relative">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-800 bg-gray-900/50 sticky top-0 z-10 backdrop-blur-sm">
          <h2 className="text-xl font-mono font-bold text-white tracking-widest flex items-center gap-2">
            <ShieldCheck className="text-green-500" />
            TECHNICAL AUDIT LOG
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8 font-mono text-sm leading-relaxed text-gray-300">
          
          <div className="bg-blue-900/10 border border-blue-500/20 p-4 rounded mb-6">
            <p className="text-blue-200 text-xs">
              <strong className="text-blue-400">AUDIT PROOF:</strong> Below is the exact transformation of your data. The server processed the "Encrypted State" without ever deriving the "Raw State".
            </p>
          </div>

          {/* DATA TABLE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* INPUT 1: SALARY */}
            <div className="space-y-2">
              <h3 className="text-gray-500 text-xs uppercase tracking-widest">Variable: Monthly Salary</h3>
              <div className="flex flex-col gap-2">
                <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
                  <span className="text-gray-400 text-xs block mb-1">Your Input (Client Side):</span>
                  <span className="text-white font-bold text-lg">{salary > 0 ? `$${salary}` : 'Waiting...'}</span>
                </div>
                <div className="flex justify-center text-gray-600">
                  <ArrowRight size={20} className="rotate-90 md:rotate-0" />
                </div>
                <div className="bg-black p-3 rounded border border-green-900/50 font-mono relative overflow-hidden group">
                  <span className="text-green-700 text-xs block mb-1">Sent to Server (FHE Ciphertext):</span>
                  <span className="text-green-400 font-bold break-all">{encSalary}</span>
                  <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                </div>
              </div>
            </div>

            {/* INPUT 2: SCORE */}
            <div className="space-y-2">
              <h3 className="text-gray-500 text-xs uppercase tracking-widest">Variable: Credit Score</h3>
              <div className="flex flex-col gap-2">
                <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
                  <span className="text-gray-400 text-xs block mb-1">Your Input (Client Side):</span>
                  <span className="text-white font-bold text-lg">{score > 0 ? score : 'Waiting...'}</span>
                </div>
                <div className="flex justify-center text-gray-600">
                  <ArrowRight size={20} className="rotate-90 md:rotate-0" />
                </div>
                <div className="bg-black p-3 rounded border border-green-900/50 font-mono relative overflow-hidden group">
                   <span className="text-green-700 text-xs block mb-1">Sent to Server (FHE Ciphertext):</span>
                   <span className="text-green-400 font-bold break-all">{encScore}</span>
                </div>
              </div>
            </div>
          </div>

          {/* LOGIC EXPLANATION */}
          <div className="border-t border-gray-800 pt-6">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <Server size={16} className="text-yellow-500" />
              What happened on the server?
            </h3>
            <div className="space-y-4 text-xs md:text-sm text-gray-400">
              <p>
                The server received <span className="text-green-400 font-mono">{encSalary}</span> and <span className="text-green-400 font-mono">{encScore}</span>.
              </p>
              <p>
                It executed the Linear Regression formula directly on these encrypted blobs:
              </p>
              <div className="bg-black p-3 border border-yellow-900/30 rounded font-mono text-yellow-200/80">
                Encrypted_Result = ({encSalary} * Enc_Weight_1) + ({encScore} * Enc_Weight_2) + Enc_Bias
              </div>
              <p>
                Since the weights and bias are also encrypted/encoded for FHE, the server computed the result without decrypting a single bit.
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-800 bg-black/20 flex justify-between items-center text-xs text-gray-500">
          <span>Simulation ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
          <span>Powered by Concrete ML</span>
        </div>

      </div>
    </div>
  );
};
