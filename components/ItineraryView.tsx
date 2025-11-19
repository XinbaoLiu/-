
import React, { useState } from 'react';
import { Itinerary, Activity, Language } from '../types';
import { MapPinIcon, UtensilsIcon, CalendarIcon, EditIcon, SaveIcon, ShareIcon, UsersIcon } from './Icons';
import { translations } from '../translations';

interface ItineraryViewProps {
  itinerary: Itinerary;
  onReset: () => void;
  language: Language;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({ itinerary: initialItinerary, onReset, language }) => {
  const [itinerary, setItinerary] = useState(initialItinerary);
  const [isEditing, setIsEditing] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const t = translations[language];
  
  const scrollToDay = (dayNum: number) => {
    const el = document.getElementById(`day-${dayNum}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleActivityChange = (dayIndex: number, activityIndex: number, field: keyof Activity, value: string) => {
    const newItinerary = { ...itinerary };
    newItinerary.days[dayIndex].activities[activityIndex] = {
      ...newItinerary.days[dayIndex].activities[activityIndex],
      [field]: value
    };
    setItinerary(newItinerary);
  };

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleShare = () => {
    setIsSharing(true);
    // Simulate copying link
    setTimeout(() => setIsSharing(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in pb-24">
      {/* Top Action Bar */}
      <div className="flex justify-between items-center mb-6">
         <button 
            onClick={onReset}
            className="text-sm font-medium text-slate-500 hover:text-brand-600 flex items-center gap-1 transition-colors"
          >
            ← {t.startOver}
         </button>
         
         <div className="flex items-center gap-3">
            {/* Simulated Collaborators */}
            <div className="flex -space-x-2 mr-4">
                <img className="w-8 h-8 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?img=1" alt="User 1" title="You" />
                <img className="w-8 h-8 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?img=5" alt="User 2" title="Collaborator 1" />
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">+2</div>
            </div>

            <button 
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {isSharing ? <span className="text-brand-600">{t.linkCopied}</span> : (
                <>
                  <ShareIcon className="w-4 h-4" /> {t.share}
                </>
              )}
            </button>
            
            <button 
              onClick={toggleEdit}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                isEditing 
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30' 
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isEditing ? (
                <>
                  <SaveIcon className="w-4 h-4" /> {t.done}
                </>
              ) : (
                <>
                  <EditIcon className="w-4 h-4" /> {t.edit}
                </>
              )}
            </button>
         </div>
      </div>

      {/* Header */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-8 relative group">
        <div className="bg-slate-900 text-white p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/4"></div>
          <div className="relative z-10">
            {isEditing ? (
               <input 
                  value={itinerary.tripTitle}
                  onChange={(e) => setItinerary({...itinerary, tripTitle: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight focus:outline-none focus:border-brand-400"
               />
            ) : (
               <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight">
                  {itinerary.tripTitle}
               </h1>
            )}
            
            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              {itinerary.destinationSummary}
            </p>
          </div>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 bg-brand-50/50 border-t border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                <UtensilsIcon className="w-5 h-5 text-brand-600" /> {t.localFlavors}
              </h3>
              <div className="flex flex-wrap gap-2">
                {itinerary.localFoodToTry.map((food, idx) => (
                  <span key={idx} className="bg-white border border-brand-100 text-slate-700 px-3 py-1 rounded-lg text-sm shadow-sm">
                    {food}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="text-lg">🎒</span> {t.packingEssentials}
              </h3>
              <div className="flex flex-wrap gap-2">
                {itinerary.packingTips.map((item, idx) => (
                  <span key={idx} className="bg-white border border-slate-200 text-slate-600 px-3 py-1 rounded-lg text-sm shadow-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
        </div>
      </div>

      {/* Day Navigation (Sticky) */}
      <div className="sticky top-4 z-20 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <div className="flex gap-3 p-1">
          {itinerary.days.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => scrollToDay(day.dayNumber)}
              className="whitespace-nowrap bg-white/90 backdrop-blur-md shadow-md border border-slate-200 px-5 py-2.5 rounded-full text-sm font-bold text-slate-700 hover:bg-brand-500 hover:text-white hover:border-brand-500 transition-all"
            >
              {t.dayPrefix}{day.dayNumber}{t.daySuffix}
            </button>
          ))}
        </div>
      </div>

      {/* Daily Details */}
      <div className="space-y-10">
        {itinerary.days.map((day, dayIndex) => (
          <div id={`day-${day.dayNumber}`} key={day.dayNumber} className="relative scroll-mt-24">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-slate-900 text-white w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg shadow-slate-900/20">
                {day.dayNumber}
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold text-slate-900">{day.theme}</h2>
                <p className="text-slate-500 text-sm flex items-center gap-1">
                  <CalendarIcon className="w-4 h-4" />
                  {day.activities.length} {t.activitiesPlanned}
                </p>
              </div>
            </div>

            <div className="border-l-2 border-slate-200 ml-6 pl-8 space-y-8 relative">
              {day.activities.map((activity, actIndex) => (
                <div key={actIndex} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[39px] top-6 w-5 h-5 rounded-full bg-white border-4 border-brand-500 z-10 group-hover:scale-110 transition-transform"></div>
                  
                  <div className={`bg-white p-6 rounded-2xl shadow-sm border transition-all ${isEditing ? 'border-brand-300 ring-4 ring-brand-50' : 'border-slate-100 hover:shadow-md'}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                       {isEditing ? (
                          <input 
                            value={activity.title}
                            onChange={(e) => handleActivityChange(dayIndex, actIndex, 'title', e.target.value)}
                            className="flex-grow text-lg font-bold text-slate-800 border-b border-slate-200 focus:border-brand-500 focus:outline-none"
                            placeholder="Activity Title"
                          />
                       ) : (
                          <h3 className="text-lg font-bold text-slate-800">{activity.title}</h3>
                       )}
                      
                      {isEditing ? (
                         <input 
                            value={activity.time}
                            onChange={(e) => handleActivityChange(dayIndex, actIndex, 'time', e.target.value)}
                            className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-1 rounded border-b border-transparent focus:border-brand-500 focus:outline-none w-24 text-right"
                         />
                      ) : (
                         <span className="text-xs font-bold tracking-wide uppercase text-brand-600 bg-brand-50 px-2 py-1 rounded">
                           {activity.time}
                         </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1 text-sm text-slate-500 mb-3">
                      <MapPinIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      {isEditing ? (
                         <input 
                           value={activity.placeName}
                           onChange={(e) => handleActivityChange(dayIndex, actIndex, 'placeName', e.target.value)}
                           className="font-medium text-slate-700 border-b border-slate-200 focus:border-brand-500 focus:outline-none"
                           placeholder="Place Name"
                         />
                      ) : (
                         <span className="font-medium text-slate-700">{activity.placeName}</span>
                      )}
                    </div>

                    {isEditing ? (
                      <textarea 
                         value={activity.description}
                         onChange={(e) => handleActivityChange(dayIndex, actIndex, 'description', e.target.value)}
                         className="w-full text-slate-600 leading-relaxed border border-slate-200 rounded p-2 focus:border-brand-500 focus:outline-none text-sm"
                         rows={3}
                      />
                    ) : (
                      <p className="text-slate-600 leading-relaxed">
                        {activity.description}
                      </p>
                    )}

                    {!isEditing && (
                      <div className="mt-4 rounded-xl overflow-hidden h-48 w-full relative bg-slate-100">
                        <img 
                          src={`https://picsum.photos/seed/${activity.placeName.replace(/\s/g, '') + actIndex}/800/400`} 
                          alt={activity.placeName}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
