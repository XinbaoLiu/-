
import React from 'react';
import { RouteSuggestion, Language } from '../types';
import { SparklesIcon, ChevronLeftIcon, MapPinIcon } from './Icons';
import { translations } from '../translations';

interface RouteSelectionProps {
  suggestions: RouteSuggestion[];
  onSelect: (route: RouteSuggestion) => void;
  onBack: () => void;
  isLoading: boolean;
  language: Language;
}

export const RouteSelection: React.FC<RouteSelectionProps> = ({ suggestions, onSelect, onBack, isLoading, language }) => {
  const t = translations[language];

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in">
      <div className="mb-8 flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          disabled={isLoading}
        >
          <ChevronLeftIcon className="w-6 h-6 text-slate-600" />
        </button>
        <div>
          <h2 className="text-3xl font-serif font-bold text-slate-800">{t.routeTitle}</h2>
          <p className="text-slate-500">{t.routeSubtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {suggestions.map((route) => (
          <button
            key={route.id}
            onClick={() => onSelect(route)}
            disabled={isLoading}
            className="group relative text-left bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-brand-300 flex flex-col h-full transform hover:-translate-y-1"
          >
            <div className="absolute top-4 right-4">
               <span className="bg-brand-50 text-brand-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide border border-brand-100">
                  {route.matchLabel}
               </span>
            </div>

            <div className="mb-4 mt-2">
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                {route.title}
              </h3>
              <p className="text-sm font-bold text-slate-400 mt-1">{route.estimatedCost}</p>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
              {route.description}
            </p>

            <div className="space-y-3 mb-6">
               <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <MapPinIcon className="w-3 h-3" /> {t.routeHighlights}
               </h4>
               <ul className="space-y-2">
                  {route.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-brand-400 rounded-full mt-1.5 flex-shrink-0"></span>
                      {highlight}
                    </li>
                  ))}
               </ul>
            </div>

            <div className={`w-full py-3 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${isLoading ? 'bg-slate-100 text-slate-400' : 'bg-slate-900 text-white group-hover:bg-brand-600'}`}>
               {isLoading ? t.routeSelecting : t.routeSelectBtn}
            </div>
          </button>
        ))}
      </div>
      
      {isLoading && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center flex-col">
           <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
           <p className="font-medium text-slate-600 animate-pulse">{t.loadingMsg}</p>
        </div>
      )}
    </div>
  );
};
