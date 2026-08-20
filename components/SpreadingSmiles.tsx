'use client';

import { useState } from 'react';
import { BENEFICIARY_STORIES, TestimonialStory } from '@/lib/data';
import { Quote, Heart, Sparkles, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

export default function SpreadingSmiles() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = BENEFICIARY_STORIES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? BENEFICIARY_STORIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === BENEFICIARY_STORIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700 dark:text-lime-400 bg-lime-100 dark:bg-lime-950/80 px-3 py-1 rounded-sm border border-lime-200 dark:border-lime-800">
          Real Beneficiary Stories
        </span>
        <h2 className="text-3xl sm:text-4xl font-black leading-[1.1] text-slate-900 dark:text-white mt-3 tracking-tight">
          Spreading Smiles, Changing Lives
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2">
          Behind every tree planted, every elder cared for, and every daughter supported is a real human heart and a renewed future.
        </p>
      </div>

      {/* Main Interactive Story Box */}
      <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-sm p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-md relative overflow-hidden">
        
        {/* Decorative corner dash line inspired by design reference */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-lime-200/40 to-transparent dark:from-lime-900/20 rounded-bl-full pointer-events-none"></div>

        {/* Avatars Selector Row */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8 flex-wrap">
          {BENEFICIARY_STORIES.map((story, idx) => (
            <button
              key={story.id}
              onClick={() => setActiveIndex(idx)}
              className={`group relative rounded-sm p-1 transition-all duration-300 ${
                activeIndex === idx
                  ? 'ring-3 ring-lime-400 scale-110 shadow-md'
                  : 'opacity-60 hover:opacity-100 hover:scale-105'
              }`}
              title={story.name}
            >
              <img
                src={story.avatarUrl}
                alt={story.name}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-white dark:border-slate-800"
              />
              {activeIndex === idx && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-lime-400 rotate-45 rounded-xs"></div>
              )}
            </button>
          ))}
        </div>

        {/* Quote and Story Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Left Photo (4 cols) */}
          <div className="md:col-span-4 relative rounded-sm overflow-hidden shadow-sm h-52 sm:h-64 bg-slate-100 dark:bg-slate-800">
            <img
              src={current.image}
              alt={current.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-sm text-[10px] font-bold text-lime-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{current.category}</span>
            </div>
          </div>

          {/* Right Text (8 cols) */}
          <div className="md:col-span-8 space-y-4">
            <div className="w-10 h-10 rounded-full bg-lime-100 dark:bg-lime-950 text-lime-700 dark:text-lime-400 flex items-center justify-center">
              <Quote className="w-5 h-5" />
            </div>

            <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 italic leading-relaxed">
              &ldquo;{current.quote}&rdquo;
            </p>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-black text-slate-900 dark:text-white">
                  {current.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                  <span>{current.role}</span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-lime-600" />
                    {current.location}
                  </span>
                </p>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-sm bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                  aria-label="Previous Story"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 transition-colors shadow-xs"
                  aria-label="Next Story"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
