
import React, { useState } from 'react';
import { TripFormData, Budget, Companion, Language } from '../types';
import { PlaneIcon, CalendarIcon, UserIcon, SparklesIcon } from './Icons';
import { translations } from '../translations';

interface TripFormProps {
  onSubmit: (data: TripFormData) => void;
  isLoading: boolean;
  language: Language;
}

export const TripForm: React.FC<TripFormProps> = ({ onSubmit, isLoading, language }) => {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState<Budget>(Budget.Moderate);
  const [companion, setCompanion] = useState<Companion>(Companion.Couple);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const t = translations[language];

  const toggleInterest = (interestKey: string) => {
    setSelectedInterests(prev => 
      prev.includes(interestKey) 
        ? prev.filter(i => i !== interestKey)
        : [...prev, interestKey]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;
    
    onSubmit({
      destination,
      days,
      budget,
      companion,
      interests: selectedInterests.length > 0 ? selectedInterests : ["General Sightseeing"]
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-serif font-bold text-slate-800 mb-2">{t.formTitle}</h2>
        <p className="text-slate-500">{t.formSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Destination */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700 uppercase tracking-wider">{t.labelDestination}</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <PlaneIcon className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-brand-500 transition-all text-lg font-medium shadow-inner"
              placeholder={t.placeholderDestination}
              required
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Duration */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700 uppercase tracking-wider">{t.labelDuration}</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <CalendarIcon className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="number"
                min="1"
                max="14"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value))}
                className="block w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-brand-500 transition-all font-medium shadow-inner"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Budget */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700 uppercase tracking-wider">{t.labelBudget}</label>
            <div className="grid grid-cols-3 gap-2">
               {Object.entries(Budget).map(([key, val]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setBudget(val)}
                    disabled={isLoading}
                    className={`py-3 px-2 rounded-xl text-sm font-medium transition-all border ${
                      budget === val
                        ? 'bg-brand-50 border-brand-500 text-brand-900 shadow-sm'
                        : 'bg-slate-50 border-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {t.budgetOptions[key]}
                  </button>
               ))}
            </div>
          </div>
        </div>

        {/* Companion */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700 uppercase tracking-wider">{t.labelCompanion}</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(Companion).map(([key, val]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCompanion(val)}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all border ${
                  companion === val
                    ? 'bg-brand-50 border-brand-500 text-brand-900 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-brand-200 hover:bg-slate-50'
                }`}
                disabled={isLoading}
              >
                {t.companionOptions[key]}
              </button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700 uppercase tracking-wider">{t.labelInterests}</label>
          <div className="flex flex-wrap gap-2">
            {Object.keys(translations.en.interests).map((interestKey) => (
              <button
                key={interestKey}
                type="button"
                onClick={() => toggleInterest(interestKey)}
                disabled={isLoading}
                className={`py-1.5 px-4 rounded-full text-xs font-medium transition-all border ${
                  selectedInterests.includes(interestKey)
                    ? 'bg-slate-800 border-slate-800 text-white shadow-md transform scale-105'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {t.interests[interestKey]}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 ${
            isLoading 
            ? 'bg-slate-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-brand-500 to-teal-600 hover:shadow-brand-500/25'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t.btnGenerating}
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5" />
              {t.btnGenerate}
            </>
          )}
        </button>
      </form>
    </div>
  );
};
