import React from 'react';
import { Smartphone, Gift, Globe, Layers } from 'lucide-react';
import { CoinIcon, HeartIcon } from './Icons';

const Features: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-4 mt-8 max-w-md mx-auto">
      <div className="bg-white p-4 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center text-center space-y-2">
        <div className="relative">
          <Smartphone className="text-igc-teal w-8 h-8" />
          <div className="absolute -top-1 -right-1">
             <span className="flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
              </span>
          </div>
        </div>
        <h4 className="font-bold text-slate-700 text-sm">AR Hunter</h4>
        <p className="text-xs text-slate-500">Locate & collect treasures in the real world.</p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center text-center space-y-2">
        <div className="relative">
           <Layers className="text-igc-goldDark w-8 h-8" />
        </div>
        <h4 className="font-bold text-slate-700 text-sm">Ecosystem</h4>
        <p className="text-xs text-slate-500">From strategy to action. Web & Mobile.</p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center text-center space-y-2">
         <CoinIcon className="w-8 h-8" />
        <h4 className="font-bold text-slate-700 text-sm">Rewards</h4>
        <p className="text-xs text-slate-500">Exchange IGC points for real value.</p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center text-center space-y-2">
        <HeartIcon className="w-8 h-8 animate-pulse-slow" />
        <h4 className="font-bold text-slate-700 text-sm">Share Love</h4>
        <p className="text-xs text-slate-500">Place hearts & gifts for others to find.</p>
      </div>
    </div>
  );
};

export default Features;
