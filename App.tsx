import React, { useState, useCallback } from 'react';
import { Terminal } from './components/Terminal';
import { Visualizer } from './components/Visualizer';
import { InputForm } from './components/InputForm';
import { InfoModal } from './components/InfoModal';
import { LogEntry, SimulationStep, UserInput } from './types';
import { RotateCcw, FileText } from 'lucide-react';

// Helper to generate consistent fake-hex based on input
const pseudoEncrypt = (val: number, seedModifier: number): string => {
  const seed = val * seedModifier;
  const hexPart = Math.floor(Math.abs(Math.sin(seed) * 1e14)).toString(16);
  return "0x" + hexPart.substring(0, 6) + "..." + hexPart.substring(hexPart.length - 4);
};

export default function App() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [step, setStep] = useState<SimulationStep>('IDLE');
  const [inputs, setInputs] = useState<UserInput | null>(null);
  const [simulationResult, setSimulationResult] = useState<boolean | null>(null);
  const [showInput, setShowInput] = useState<boolean>(true);
  const [showInfo, setShowInfo] = useState<boolean>(false);

  const addLog = (text: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev, { id: Math.random().toString(36).substr(2, 9), text, type }]);
  };

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  // Determine Approval Logic (Mocking the ML Model)
  const calculateResult = (salary: number, score: number) => {
    return salary >= 3000 && score >= 600;
  };

  const handleStart = (salary: number, score: number) => {
    setInputs({ salary, creditScore: score });
    setShowInput(false);
    runSimulation(salary, score);
  };

  const handleReset = () => {
    setStep('IDLE');
    setLogs([]);
    setInputs(null);
    setSimulationResult(null);
    setShowInput(true);
  };

  const runSimulation = useCallback(async (salary: number, score: number) => {
    setLogs([]); 
    setStep('INITIALIZING');

    // Generate consistent "ciphertexts" for this run
    const encSalary = pseudoEncrypt(salary, 12345);
    const encScore = pseudoEncrypt(score, 67890);
    
    const result = calculateResult(salary, score);

    // Initialization
    addLog("============================================================", 'system');
    addLog(">>> INITIALIZING ZAMA SECURE TERMINAL v1.2 <<<", 'system');
    addLog("============================================================", 'system');
    await sleep(600);

    // Step 1: Compile
    setStep('COMPILING');
    addLog("STEP 1: PREPARING FHE ENVIRONMENT...", 'info');
    await sleep(400);
    addLog(">>> LOADING CONCRETE ML LIBRARY", 'system');
    addLog("    [Compiler] Quantizing model weights to integers...", 'info');
    await sleep(500);
    addLog("    [Keys] Generating Secret Key (Client-Side Only)...", 'warning');
    await sleep(500);
    addLog("    [Keys] Generating Evaluation Key (Public)...", 'info');
    await sleep(600);
    addLog("✅ KEYS GENERATED. Evaluation Key sent to Server.", 'success');
    await sleep(800);

    // Step 2: Encrypt
    setStep('ENCRYPTING');
    addLog("STEP 2: ENCRYPTING CLIENT INPUTS...", 'info');
    await sleep(400);
    addLog(`    Input: Salary=${salary}, Score=${score}`, 'info');
    await sleep(300);
    addLog(">>> APPLYING LWE ENCRYPTION (Learning With Errors)...", 'system');
    await sleep(500);
    addLog("    [Math] Adding random gaussian noise to inputs...", 'info');
    addLog(`    [Output] Salary -> ${encSalary}`, 'warning');
    addLog(`    [Output] Score  -> ${encScore}`, 'warning');
    await sleep(800);
    addLog("🚀 SENDING CIPHERTEXT TO SERVER. (Data is opaque)", 'success');
    await sleep(1000);

    // Step 3: Computation
    setStep('PROCESSING');
    addLog("STEP 3: BLIND COMPUTATION ON SERVER", 'info');
    await sleep(500);
    addLog(">>> EXECUTING FHE CIRCUIT", 'system');
    addLog(`    Server Input: [${encSalary}, ${encScore}]`, 'error');
    
    // Simulate Progress Bar
    let progress = "";
    for (let i = 0; i < 20; i++) {
        progress += "▓";
        if (i % 4 === 0) {
            const ops = ["PBS (Programmable Bootstrapping)...", "Homomorphic Dot Product...", "Modulus Switching...", "Key Switching..."];
            const op = ops[Math.floor(Math.random() * ops.length)];
            addLog(`    [OP] ${op} ${progress.length * 5}%`, 'info');
        }
        await sleep(150); 
    }
    addLog("    PROCESSING: [▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓] 100%", 'success');
    await sleep(500);

    // Step 4: Decrypt
    setStep('DECRYPTING');
    addLog(">>> COMPUTATION COMPLETE. RETURNING ENCRYPTED RESULT.", 'system');
    await sleep(500);
    addLog("============================================================", 'system');
    addLog("STEP 4: DECRYPTION (CLIENT SIDE)", 'info');
    addLog("============================================================", 'system');
    await sleep(600);
    addLog("    [Client] Using Secret Key to strip noise...", 'info');
    await sleep(500);

    const statusText = result ? "APPROVED" : "REJECTED";
    setSimulationResult(result);
    
    if (result) {
        addLog(`🔑 DECRYPTED OUTPUT: [${statusText}]`, 'success');
    } else {
        addLog(`🔑 DECRYPTED OUTPUT: [${statusText}]`, 'error');
    }
    
    addLog(`⏱️ Total FHE Time: 0.92s`, 'info');
    await sleep(500);
    
    addLog("------------------------------------------------------------", 'system');
    addLog(`🚫 PROOF: Server computed result using '${encSalary}' only.`, 'system');
    addLog("------------------------------------------------------------", 'system');

    setStep('FINISHED');

  }, []);

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono flex flex-col scanlines relative z-10">
      
      {/* Input Form Overlay */}
      {showInput && <InputForm onSubmit={handleStart} />}
      
      {/* Info Modal */}
      {showInfo && <InfoModal onClose={() => setShowInfo(false)} inputs={inputs} />}

      {/* Header - Sticky */}
      <header className="sticky top-0 p-4 border-b border-green-900/50 flex justify-between items-center bg-black/95 backdrop-blur-sm z-30 shadow-lg">
        <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
            <h1 className="text-xl font-bold tracking-widest text-white glow-text">
                ZAMA<span className="text-green-500">.AI</span> <span className="text-gray-600">|</span> CONCRETE ML
            </h1>
        </div>
        <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowInfo(true)}
              className="flex items-center gap-2 text-xs md:text-sm text-blue-400 hover:text-blue-300 transition-colors border border-blue-900/50 px-3 py-2 rounded bg-blue-900/10 hover:bg-blue-900/20"
            >
              <FileText size={16} />
              <span className="hidden md:inline font-bold">View Technical Audit</span>
              <span className="md:hidden font-bold">Audit</span>
            </button>
            <div className="hidden lg:flex gap-4 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                    <span>CPU: 12%</span>
                </div>
            </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 pb-24">
        
        {/* Left: Terminal */}
        <section className="h-[500px] lg:h-auto flex flex-col min-h-[500px]">
            <Terminal logs={logs} />
        </section>

        {/* Right: Visualizer */}
        <section className="h-[400px] lg:h-auto min-h-[400px]">
            <Visualizer step={step} inputs={inputs} result={simulationResult} />
        </section>

      </main>

      {/* Footer Controls - Sticky */}
      <footer className="fixed bottom-0 left-0 w-full p-4 border-t border-green-900/50 bg-black/95 backdrop-blur-sm z-30 flex justify-center lg:justify-end gap-4 shadow-[0_-5px_20px_rgba(0,0,0,0.8)]">
          <button 
            onClick={handleReset}
            disabled={step !== 'FINISHED'}
            className={`
                flex items-center gap-2 px-8 py-3 rounded-sm font-bold tracking-widest uppercase transition-all
                ${step === 'FINISHED' 
                    ? 'bg-green-600 hover:bg-green-500 text-black shadow-[0_0_15px_rgba(34,197,94,0.5)]' 
                    : 'bg-gray-800 text-gray-600 cursor-not-allowed'}
            `}
          >
            <RotateCcw size={18} />
            Test New Data
          </button>
      </footer>
    </div>
  );
}
