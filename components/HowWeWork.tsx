'use client';

import { HOW_WE_WORK } from '@/lib/data';
import { Search, Users, ShieldCheck, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function HowWeWork() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'Search':
        return Search;
      case 'Users':
        return Users;
      case 'ShieldCheck':
      default:
        return ShieldCheck;
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Top Banner Image with Grassroots Volunteers matching Screenshot */}
      <div className="relative rounded-sm overflow-hidden mb-12 shadow-sm border border-slate-200 dark:border-slate-800 bg-slate-900">
        <div className="h-64 sm:h-80 w-full relative">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop"
            alt="JBC Seva Community Volunteers Working Together"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        </div>

        <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400 bg-slate-900/80 px-3 py-1 rounded-sm border border-lime-500/30">
              Grassroots Methodology
            </span>
            <h2 className="text-2xl sm:text-4xl font-black leading-[1.1] text-white mt-2 tracking-tight">
              How We Work on the Ground
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-normal">
              At JBC SEVA TRUST, we believe real change happens through physical presence, community respect, and absolute financial transparency.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-sm border border-white/20 text-xs font-bold text-lime-300 shrink-0">
            <CheckCircle2 className="w-4 h-4 text-lime-400" />
            <span>100% Volunteer Driven</span>
          </div>
        </div>
      </div>

      {/* 3 Process Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {HOW_WE_WORK.map((step) => {
          const IconComp = getIcon(step.iconType);
          return (
            <div
              key={step.id}
              className="bg-white dark:bg-slate-900 rounded-sm p-6 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black font-mono text-lime-700 dark:text-lime-400 bg-lime-100 dark:bg-lime-950 px-2.5 py-1 rounded-sm">
                    Step {step.stepNumber}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-lime-400 flex items-center justify-center group-hover:bg-lime-400 group-hover:text-slate-950 transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-lime-700 dark:group-hover:text-lime-400 transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Verified Process</span>
                <ArrowUpRight className="w-4 h-4 text-lime-600 dark:text-lime-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
