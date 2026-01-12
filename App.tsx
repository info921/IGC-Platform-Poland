import React, { useState, useEffect } from 'react';
import MissionCard from './components/MissionCard';
import Features from './components/Features';
import { EventDetails, Guest, ViewState } from './types';
import { DiamondIcon, CoinIcon } from './components/Icons';
import { CheckCircle, Map, ExternalLink, Calendar } from 'lucide-react';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>(ViewState.BRIEFING);
  const [showConfetti, setShowConfetti] = useState(false);

  const guest: Guest = {
    name: "Simon Church",
    role: "Hunter (VIP)"
  };

  const event: EventDetails = {
    title: "IGC Loyalty WorkShop 2026 Warsaw",
    missionName: "IGC App Master",
    date: "21.01.2025",
    time: "13:13",
    location: "Warsaw, AiR Hotel Aleja Krakowska 42"
  };

  const handleAccept = () => {
    setViewState(ViewState.ACCEPTED);
    setShowConfetti(true);
  };

  const handleAddToCalendar = () => {
    // Parse "21.01.2025" and "13:13"
    const [day, month, year] = event.date.split('.');
    const [hour, minute] = event.time.split(':');
    
    // Warsaw is UTC+1 in January (Standard Time)
    // We construct the UTC date explicitly to avoid browser timezone issues
    // 13:13 Warsaw is 12:13 UTC
    const utcHour = Number(hour) - 1;
    
    // Create Date object in UTC
    const dateObj = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), utcHour, Number(minute)));
    
    const format = (d: Date) => {
        return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const startDate = format(dateObj);
    
    // End date: assume 4 hours later
    dateObj.setHours(dateObj.getHours() + 4);
    const endDate = format(dateObj);

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//IGC Loyalty//Mission App//EN',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@igcloyalty.com`,
      `DTSTAMP:${startDate}`,
      `DTSTART:${startDate}`,
      `DTEND:${endDate}`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:Mission: ${event.missionName}. Role: ${guest.role}. Location: ${event.location}`,
      `LOCATION:${event.location}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'mission-invite.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen font-sans circuit-pattern relative overflow-hidden">
        {/* Background Gradients */}
        <div className="fixed top-0 left-0 w-full h-full bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200 -z-20"></div>
        <div className="fixed -top-40 -right-40 w-96 h-96 bg-igc-teal/10 rounded-full blur-3xl -z-10"></div>
        <div className="fixed top-40 -left-20 w-72 h-72 bg-igc-gold/10 rounded-full blur-3xl -z-10"></div>

        {/* Confetti Effect (CSS only simple implementation for performance) */}
        {showConfetti && (
             <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div 
                        key={i}
                        className="absolute animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDuration: `${3 + Math.random() * 5}s`,
                            opacity: 0.7
                        }}
                    >
                        {i % 2 === 0 ? <DiamondIcon className="w-4 h-4" /> : <CoinIcon className="w-4 h-4" />}
                    </div>
                ))}
             </div>
        )}

      <main className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen">
        
        {/* Logo Area */}
        <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-display font-bold gold-gradient-text tracking-wider uppercase mb-2">
                IGC Loyalty
            </h1>
            <p className="text-igc-tealDark font-medium tracking-widest text-sm uppercase">
                System Initialized
            </p>
        </div>

        {viewState === ViewState.BRIEFING && (
            <div className="w-full flex flex-col items-center animate-fade-in-up">
                <MissionCard guest={guest} event={event} onAccept={handleAccept} />
                <Features />
            </div>
        )}

        {viewState === ViewState.ACCEPTED && (
            <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl text-center border-t-4 border-igc-gold animate-bounce-in">
                <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-check-pop">
                        <CheckCircle className="text-green-600 w-10 h-10" />
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2 animate-fade-in-up delay-100">Mission Accepted!</h2>
                <p className="text-slate-600 mb-6">
                    Welcome to the team, Agent {guest.name}. Your equipment is being prepared for the <strong>{event.title}</strong>.
                </p>

                <div className="bg-slate-50 p-4 rounded-xl mb-6 text-left border border-slate-200">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-2">Target Coordinates</p>
                    <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 group hover:bg-white p-2 -ml-2 rounded-lg transition-all cursor-pointer"
                    >
                        <div className="bg-white p-2 rounded-full shadow-sm group-hover:shadow-md transition-shadow">
                            <Map className="text-igc-teal" />
                        </div>
                        <div className="flex-1">
                            <p className="font-bold text-slate-800 group-hover:text-igc-tealDark transition-colors flex items-center gap-2">
                                {event.location}
                                <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </p>
                            <p className="text-sm text-slate-500">{event.date} @ {event.time}</p>
                        </div>
                    </a>
                </div>

                <div className="space-y-3">
                     <p className="text-sm text-slate-500 italic">"Localize, Acquire, Exchange, Create."</p>
                    
                    <button 
                        onClick={handleAddToCalendar}
                        className="w-full bg-white border border-slate-200 text-slate-600 font-bold py-3 px-6 rounded-xl hover:bg-slate-50 hover:text-igc-tealDark hover:border-igc-teal transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
                    >
                        <Calendar size={18} />
                        Add to Calendar
                    </button>
                    
                    <div className="pt-2">
                         <a 
                            href="mailto:support@igcloyalty.com?subject=Mission Support Request"
                            className="text-xs text-slate-400 hover:text-igc-teal transition-colors duration-300"
                        >
                            Need Assistance? <span className="underline decoration-slate-300 hover:decoration-igc-teal">Contact HQ</span>
                        </a>
                    </div>
                </div>
            </div>
        )}

        <footer className="mt-12 text-center text-slate-400 text-xs">
            <p>IGC Loyalty Systems &copy; 2025-2026</p>
            <p className="mt-1">Powered by AR Technology</p>
        </footer>
      </main>
    </div>
  );
};

export default App;