'use client';

import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenDonate: (causeId?: string) => void;
  onOpenVolunteerModal: () => void;
}

export default function HeroSection({ onOpenDonate, onOpenVolunteerModal }: HeroSectionProps) {
  return (
    <section id="home" className="pt-32 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Left: Typography & Actions */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="w-10 h-[2px] bg-lime-500"></span>
            <span className="text-sm font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase">
              JBC Seva Trust
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-6">
            Serving humanity.<br />
            Preserving nature.
          </h1>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium max-w-lg">
            We are a registered charitable trust committed to providing shelter at Anand Dham Old Age Home, supporting underprivileged marriages, expanding green cover, and building community infrastructure.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onOpenDonate()}
              className="px-8 py-4 bg-lime-500 hover:bg-lime-600 text-slate-950 font-bold rounded-sm transition-colors flex items-center gap-2"
            >
              Make a Donation
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenVolunteerModal}
              className="px-8 py-4 bg-transparent border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white font-bold rounded-sm hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-colors"
            >
              Become a Volunteer
            </button>
          </div>
        </div>

        {/* Right: Authentic Photography */}
        <div className="relative w-full">
          <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] w-full relative">
            <img 
              src="https://images.unsplash.com/photo-1542838686-37ed7a7ef3fa?q=80&w=1200&auto=format&fit=crop" 
              alt="Elderly care and community support"
              className="w-full h-full object-cover rounded-sm grayscale-[20%]"
            />
            
            {/* Authentic caption tag - No glassmorphism, just solid editorial styling */}
            <div className="absolute bottom-0 left-0 bg-white dark:bg-slate-950 p-5 sm:p-6 border-t border-r border-slate-200 dark:border-slate-800 max-w-sm">
              <p className="text-sm font-black text-slate-900 dark:text-white mb-1.5 uppercase tracking-wide">Anand Dham Initiative</p>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                Providing respectful shelter, daily nutrition, and medical care for abandoned elders in our community.
              </p>
            </div>
          </div>
        </div>
        
      </div>

      {/* Real Metrics - Minimalist & Grounded */}
      <div className="mt-20 pt-12 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="text-4xl font-black leading-[1.1] text-slate-900 dark:text-white mb-2">12.5k</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Trees Planted</div>
        </div>
        <div>
          <div className="text-4xl font-black leading-[1.1] text-slate-900 dark:text-white mb-2">150+</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Elders Supported</div>
        </div>
        <div>
          <div className="text-4xl font-black leading-[1.1] text-slate-900 dark:text-white mb-2">85</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Marriages Funded</div>
        </div>
        <div>
          <div className="text-4xl font-black leading-[1.1] text-slate-900 dark:text-white mb-2">12+</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Slum Centers</div>
        </div>
      </div>
    </section>
  );
}
