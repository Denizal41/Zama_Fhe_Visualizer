import React, { useState } from 'react';
import { Shield, ChevronRight, AlertCircle } from 'lucide-react';

interface InputFormProps {
  onSubmit: (salary: number, score: number) => void;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [salary, setSalary] = useState<string>('4200');
  const [score, setScore] = useState<string>('680');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(Number(salary), Number(score));
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-gray-900 border border-green-500/50 rounded-lg p-8 shadow-[0_0_50px_rgba(34,197,94,0.2)] relative overflow-hidden">
        {/* Decorative scanline */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent animate-pulse"></div>

        <div className="flex flex-col items-center mb-6">
          <Shield className="text-green-500 w-12 h-12 mb-2" />
          <h2 className="text-xl font-mono font-bold text-white tracking-widest text-center">
            SECURE DATA ENTRY
          </h2>
          <p className="text-xs text-green-500/70 uppercase tracking-widest mt-1">
            Zama.ai FHE Protocol Ready
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider">
              Monthly Salary ($)
            </label>
            <input 
              type="number" 
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="w-full bg-black border border-gray-700 focus:border-green-500 text-green-400 font-mono p-3 rounded outline-none transition-all focus:shadow-[0_0_10px_rgba(34,197,94,0.2)]"
              placeholder="e.g. 4500"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider">
              Credit Score (300-850)
            </label>
            <input 
              type="number" 
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="w-full bg-black border border-gray-700 focus:border-green-500 text-green-400 font-mono p-3 rounded outline-none transition-all focus:shadow-[0_0_10px_rgba(34,197,94,0.2)]"
              placeholder="e.g. 700"
              min="300"
              max="850"
              required
            />
          </div>

          <div className="bg-yellow-900/20 border border-yellow-700/50 p-3 rounded flex items-start gap-3">
             <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
             <p className="text-xs text-yellow-200/80 font-mono leading-relaxed">
               Data entered here will be encrypted <strong>before</strong> leaving this device. The server will compute approval without ever seeing these numbers.
             </p>
          </div>

          <button 
            type="submit"
            className="w-full group relative overflow-hidden bg-green-600 hover:bg-green-500 text-black font-bold font-mono py-4 rounded transition-all flex items-center justify-center gap-2"
          >
            <span className="relative z-10 flex items-center gap-2 tracking-widest uppercase">
              Encrypt & Submit <ChevronRight size={18} />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </form>
      </div>
    </div>
  );
};
