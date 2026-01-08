import React, { useEffect, useRef, useState } from 'react';
import { LogEntry } from '../types';

interface TerminalProps {
  logs: LogEntry[];
}

export const Terminal: React.FC<TerminalProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-full flex flex-col bg-black/80 border border-green-900/50 rounded-lg p-4 font-mono text-sm overflow-hidden relative glow-border">
      <div className="absolute top-2 right-4 text-xs text-green-800 uppercase tracking-widest">
        ZAMA Secure Terminal v1.2
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-2 pr-2">
        {logs.map((log) => (
          <div key={log.id} className="break-words leading-relaxed animate-fade-in">
            <span className="text-gray-500 mr-2 select-none">
              {new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}
            </span>
            <span className={
              log.type === 'system' ? 'text-blue-400 font-bold' :
              log.type === 'success' ? 'text-green-400 font-bold' :
              log.type === 'warning' ? 'text-yellow-400' :
              log.type === 'error' ? 'text-red-500' :
              'text-green-100' // info
            }>
              {log.type === 'system' && '> '}
              {log.text}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Cursor Animation */}
      <div className="mt-2 text-green-500 animate-pulse">
        _
      </div>
    </div>
  );
};
