import React from 'react';
import { Monitor, Smartphone, RefreshCw, Layers } from 'lucide-react';

interface DeviceSimulatorProps {
  deviceMode: 'desktop' | 'mobile';
  onChangeMode: (mode: 'desktop' | 'mobile') => void;
  children: React.ReactNode;
}

export default function DeviceSimulator({ deviceMode, onChangeMode, children }: DeviceSimulatorProps) {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      {/* Simulation banner control bar */}
      <header className="bg-slate-950 text-white border-b border-slate-800 px-4 py-2 flex items-center justify-between z-50 shrink-0 select-none">
        <div className="flex items-center space-x-2.5">
          <div className="w-6 h-6 rounded bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
            SCC
          </div>
          <div>
            <h1 className="text-xs font-bold text-slate-100 flex items-center space-x-1">
              <span>St. Cecilia's College Alumni Portal Simulator</span>
              <span className="text-[9px] bg-red-500/30 text-red-300 px-1 rounded font-medium animate-pulse">LIVE SIMULATOR</span>
            </h1>
            <p className="text-[9px] text-slate-400">Reviewers can toggle both platforms instantly here.</p>
          </div>
        </div>

        {/* Toggles */}
        <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-lg space-x-1 text-[11px] font-bold">
          <button
            onClick={() => onChangeMode('desktop')}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-md transition-colors cursor-pointer ${deviceMode === 'desktop' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop (Admin Portal)</span>
          </button>
          <button
            onClick={() => onChangeMode('mobile')}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-md transition-colors cursor-pointer ${deviceMode === 'mobile' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile (Alumni Portal)</span>
          </button>
        </div>

        {/* Info label */}
        <div className="hidden md:flex items-center space-x-1 text-[9px] text-slate-400">
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full inline-block animate-ping"></span>
          <span>Simulation Mode: {deviceMode.toUpperCase()}</span>
        </div>
      </header>

      {/* Main rendering slot */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden bg-slate-900/40">
        {deviceMode === 'desktop' ? (
          /* Full screen Desktop space */
          <div className="w-full h-full bg-white relative animate-fade-in">
            {children}
          </div>
        ) : (
          /* Simulated smartphone mockup wrapper */
          <div className="w-full h-full flex items-center justify-center py-6">
            <div className="relative mx-auto w-[375px] h-[780px] bg-black rounded-[48px] shadow-2xl ring-12 ring-slate-950 flex flex-col overflow-hidden border-[6px] border-slate-800">
              
              {/* Phone ear speaker & camera notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-50 flex items-center justify-center">
                <div className="w-12 h-1.5 bg-slate-800 rounded-full mb-1"></div>
                <div className="w-2.5 h-2.5 bg-slate-900 rounded-full ml-2 mb-1 border border-slate-800"></div>
              </div>

              {/* Safe area spacer inside notch */}
              <div className="h-6 bg-white shrink-0"></div>

              {/* App container inside the smartphone display screen */}
              <div className="flex-1 bg-white relative overflow-hidden flex flex-col rounded-b-[42px] rounded-t-[10px]">
                {children}
              </div>

              {/* Bottom iOS action indicator bar */}
              <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full z-50 pointer-events-none"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
