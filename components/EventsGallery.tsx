'use client';

import { useState } from 'react';
import { PAST_EVENTS, PastEvent } from '@/lib/data';
import { Calendar, MapPin, Users, Sparkles, X, ChevronRight, Image as ImageIcon } from 'lucide-react';

export default function EventsGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalEvent, setActiveModalEvent] = useState<PastEvent | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const categories = [
    { key: 'all', label: 'All Past Events' },
    { key: 'eco', label: 'Green Eco Drives' },
    { key: 'elder', label: 'Old Age Care' },
    { key: 'marriage', label: 'Girl Marriage Ceremonies' },
    { key: 'education', label: 'Child Education' },
  ];

  const filteredEvents = selectedCategory === 'all'
    ? PAST_EVENTS
    : PAST_EVENTS.filter((e) => e.category === selectedCategory);

  return (
    <section id="gallery" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700 dark:text-lime-400 bg-lime-100 dark:bg-lime-950/80 px-3 py-1 rounded-sm border border-lime-200 dark:border-lime-800">
            Past Events & Impact Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl font-black leading-[1.1] text-slate-900 dark:text-white mt-3 tracking-tight">
            Moments of Hope, Action & Smile
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
            Explore authentic photos from our green eco drives, old age home festivities, mass wedding ceremonies, and child learning drives.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-sm border border-slate-200 dark:border-slate-700">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-3.5 py-1.5 rounded-sm text-xs font-bold transition-all ${
                selectedCategory === cat.key
                  ? 'bg-lime-400 text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((evt) => (
          <div
            key={evt.id}
            onClick={() => {
              setActiveModalEvent(evt);
              setActiveImageIndex(0);
            }}
            className="group bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-sm transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Image Preview Container */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={evt.imageUrl}
                  alt={evt.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors"></div>

                <div className="absolute top-3 left-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3 py-1 rounded-sm text-[11px] font-black text-slate-900 dark:text-white flex items-center gap-1.5 shadow-sm">
                  <Calendar className="w-3 h-3 text-lime-600 dark:text-lime-400" />
                  <span>{evt.date}</span>
                </div>

                <div className="absolute bottom-3 right-3 bg-slate-900/90 text-lime-400 backdrop-blur-md px-2.5 py-1 rounded-sm text-[10px] font-bold flex items-center gap-1 shadow-sm">
                  <ImageIcon className="w-3 h-3" />
                  <span>{evt.galleryImages.length} Photos</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-lime-600 dark:text-lime-400 shrink-0" />
                  <span className="truncate">{evt.location}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-lime-700 dark:group-hover:text-lime-400 transition-colors line-clamp-2">
                  {evt.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 font-normal">
                  {evt.impactSummary}
                </p>
              </div>
            </div>

            {/* Footer Status */}
            <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-300">
                <Users className="w-3.5 h-3.5 text-lime-600 dark:text-lime-400" />
                {evt.attendeesCount} Participants
              </span>

              <span className="text-xs font-black text-lime-700 dark:text-lime-400 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                View Photos <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Photo Lightbox Modal */}
      {activeModalEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden my-auto">
            
            {/* Modal Header */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div>
                <h3 className="text-base font-black text-white">{activeModalEvent.title}</h3>
                <p className="text-xs text-lime-400 flex items-center gap-2 mt-0.5">
                  <span>{activeModalEvent.date}</span>
                  <span>•</span>
                  <span>{activeModalEvent.location}</span>
                </p>
              </div>

              <button
                onClick={() => setActiveModalEvent(null)}
                className="p-1.5 rounded-sm bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Lightbox Display */}
            <div className="p-6 space-y-6">
              <div className="relative h-72 sm:h-96 w-full rounded-sm overflow-hidden bg-slate-950">
                <img
                  src={activeModalEvent.galleryImages[activeImageIndex] || activeModalEvent.imageUrl}
                  alt={activeModalEvent.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {activeModalEvent.galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-16 rounded-full overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx ? 'border-lime-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Story & Impact Description */}
              <div className="p-4 rounded-sm bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-lime-700 dark:text-lime-400">
                  <Sparkles className="w-4 h-4" />
                  <span>Event Impact Summary</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                  {activeModalEvent.impactSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
