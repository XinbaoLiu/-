
import React, { useState } from 'react';
import { TripForm } from './components/TripForm';
import { ItineraryView } from './components/ItineraryView';
import { RouteSelection } from './components/RouteSelection';
import { TripFormData, Itinerary, RouteSuggestion, Language } from './types';
import { generateItinerary, generateRouteSuggestions } from './services/geminiService';
import { GlobeIcon } from './components/Icons';
import { translations } from './translations';

type Step = 'form' | 'selection' | 'itinerary';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('form');
  const [formData, setFormData] = useState<TripFormData | null>(null);
  const [suggestions, setSuggestions] = useState<RouteSuggestion[]>([]);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [language, setLanguage] = useState<Language>('zh');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = translations[language];

  // Step 1: Form -> Get Suggestions
  const handleFormSubmit = async (data: TripFormData) => {
    setIsLoading(true);
    setError(null);
    setFormData(data);
    try {
      const routes = await generateRouteSuggestions(data, language);
      setSuggestions(routes);
      setStep('selection');
    } catch (err) {
      console.error(err);
      setError(t.errorRoutes);
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Selection -> Get Itinerary
  const handleRouteSelect = async (route: RouteSuggestion) => {
    if (!formData) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateItinerary(formData, route, language);
      setItinerary(result);
      setStep('itinerary');
    } catch (err) {
      console.error(err);
      setError(t.errorItinerary);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToForm = () => {
    setStep('form');
    setError(null);
  };

  const handleReset = () => {
    setStep('form');
    setItinerary(null);
    setFormData(null);
    setSuggestions([]);
    setError(null);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en');
  };

  return (
    <div className="min-h-screen font-sans text-slate-900">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
              <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-teal-600 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl">
                W
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-slate-800">{t.appTitle}</span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 text-sm font-medium hover:bg-slate-200 transition-colors"
              >
                <GlobeIcon className="w-4 h-4" />
                {language === 'en' ? 'English' : '中文'}
              </button>
              <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">{t.navAbout}</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {step !== 'itinerary' && (
           <div className="relative">
             {/* Hero Background */}
             <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
               <div className="absolute bottom-0 right-0 w-[800px] h-[500px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
             </div>

             <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
               <div className="text-center mb-12">
                  <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-6">
                   {t.heroTitle} <br/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-teal-500">
                     {t.heroSubtitle}
                   </span>
                 </h1>
                 <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                   {t.heroDesc}
                 </p>
               </div>

               {step === 'form' && (
                 <TripForm onSubmit={handleFormSubmit} isLoading={isLoading} language={language} />
               )}

               {step === 'selection' && (
                 <RouteSelection 
                    suggestions={suggestions} 
                    onSelect={handleRouteSelect} 
                    onBack={handleBackToForm}
                    isLoading={isLoading}
                    language={language}
                 />
               )}

               {error && (
                 <div className="max-w-2xl mx-auto mt-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3 animate-shake">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                   {error}
                 </div>
               )}
             </div>
           </div>
        )}

        {step === 'itinerary' && itinerary && (
          <div className="bg-slate-50 min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8">
            <ItineraryView itinerary={itinerary} onReset={handleReset} language={language} />
          </div>
        )}
      </main>
      
      {/* Footer */}
      {step !== 'itinerary' && (
        <footer className="bg-white py-8 border-t border-slate-100 mt-auto">
          <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} {t.appTitle}. Powered by Google Gemini.</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
