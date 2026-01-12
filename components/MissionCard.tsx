import React from 'react';
import { EventDetails, Guest } from '../types';
import { DiamondIcon, CoinIcon } from './Icons';
import { MapPin, Calendar, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

interface MissionCardProps {
  guest: Guest;
  event: EventDetails;
  onAccept: () => void;
}

const MissionCard: React.FC<MissionCardProps> = ({ guest, event, onAccept }) => {
  return (
    <div className="relative w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 z-10 transform transition-all duration-500 hover:scale-[1.02]">
      {/* Header / Top Bar */}
      <div className="bg-gradient-to-r from-igc-tealDark to-igc-teal h-32 relative p-6">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <CoinIcon className="w-24 h-24" />
        </div>
        <div className="flex justify-between items-start">
          <div>
            <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">
              NEW MISSION AVAILABLE
            </span>
            <h2 className="text-white font-display text-3xl font-bold mt-2 leading-tight">
              {guest.name}
            </h2>
            <p className="text-teal-100 text-sm mt-1 flex items-center gap-1">
              <ShieldCheck size={14} /> Role: {guest.role}
            </p>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 relative">
        {/* Floating decoration */}
        <div className="absolute -top-8 right-6 bg-white p-2 rounded-xl shadow-lg border border-slate-100 animate-float">
            <DiamondIcon className="w-12 h-12" />
        </div>

        <div className="mt-2 space-y-6">
            
          {/* Mission Briefing Section (Inspired by PDF Page 4) */}
          <div className="bg-slate-50 border-l-4 border-igc-teal p-4 rounded-r-lg shadow-sm">
            <h3 className="font-bold text-slate-800 uppercase tracking-wide text-sm mb-1">Mission Briefing</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We are leaving Headquarters (Web) and heading into the field. Your objective is to join the <strong className="text-igc-tealDark">{event.title}</strong> to unlock the future of loyalty ecosystems.
            </p>
          </div>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center gap-4 p-3 rounded-xl bg-amber-50 border border-amber-100">
                <div className="bg-amber-100 p-2 rounded-full text-amber-600">
                    <Calendar size={20} />
                </div>
                <div>
                    <p className="text-xs text-amber-600 font-bold uppercase">Date</p>
                    <p className="text-slate-800 font-semibold">{event.date}</p>
                </div>
            </div>

            <div className="flex items-center gap-4 p-3 rounded-xl bg-blue-50 border border-blue-100">
                <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                    <Clock size={20} />
                </div>
                <div>
                    <p className="text-xs text-blue-600 font-bold uppercase">Time</p>
                    <p className="text-slate-800 font-semibold">{event.time}</p>
                </div>
            </div>

            <div className="flex items-center gap-4 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                <div className="bg-emerald-100 p-2 rounded-full text-emerald-600">
                    <MapPin size={20} />
                </div>
                <div>
                    <p className="text-xs text-emerald-600 font-bold uppercase">Target Location</p>
                    <p className="text-slate-800 font-semibold">{event.location}</p>
                </div>
            </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={onAccept}
            className="w-full group bg-gradient-to-r from-igc-goldDark to-igc-gold hover:from-amber-600 hover:to-amber-500 text-white font-bold py-4 px-6 rounded-2xl shadow-lg transform transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>ACCEPT MISSION</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-center text-xs text-slate-400">
            *Official briefing for future treasure hunters.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MissionCard;
