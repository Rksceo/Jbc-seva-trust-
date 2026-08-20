'use client';

import { ArrowUpRight, CheckCircle2, Trees, Heart, Users, GraduationCap } from 'lucide-react';

interface MissionVisionProps {
  onOpenDonate: (causeId?: string) => void;
}

export default function MissionVision({ onOpenDonate }: MissionVisionProps) {
  const pillars = [
    {
      num: '01',
      title: 'Green Eco & Tree Plantation Drives',
      desc: 'Planting 10,000 native shade & fruit trees, constructing village rainwater harvesters, and eliminating single-use plastic.',
      icon: Trees,
      tag: 'Sustainability',
      causeId: 'eco-plantation',
    },
    {
      num: '02',
      title: 'Anand Dham - Old Age Home Sanctuary',
      desc: 'Providing destitute and abandoned senior citizens with dignified housing, 24/7 medical nursing, nutritious meals, and warmth.',
      icon: Heart,
      tag: 'Elder Care',
      causeId: 'anand-dham-elder',
    },
    {
      num: '03',
      title: 'Marriage Support for Underprivileged Girls (Kanyadaan)',
      desc: 'Solemnizing mass weddings for poor families with traditional respect, wedding essentials, and sewing machines for independent earning.',
      icon: Users,
      tag: 'Women Empowerment',
      causeId: 'kanyadaan-marriage',
    },
    {
      num: '04',
      title: 'Child Education & Midday Meal Kits (Vidya & Poshan)',
      desc: 'Sponsoring school bags, uniforms, books, digital tablet learning, and daily protein meals for underprivileged children.',
      icon: GraduationCap,
      tag: 'Education',
      causeId: 'vidya-child-education',
    },
    {
      num: '05',
      title: 'Divine Temple Construction Project',
      desc: 'Building a sacred temple space for community worship, meditation, and spiritual gatherings.',
      icon: Users,
      tag: 'Spiritual Center',
      causeId: 'temple-building',
    },
  ];

  return (
    <section id="causes" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700 dark:text-lime-400 bg-lime-100 dark:bg-lime-950/80 px-3 py-1 rounded-sm border border-lime-200 dark:border-lime-800">
          Core Pillars of Seva
        </span>
        <h2 className="text-3xl sm:text-4xl font-black leading-[1.1] text-slate-900 dark:text-white mt-3 tracking-tight">
          Empowering Communities, Restoring Nature & Creating Futures
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
          At JBC SEVA TRUST, we combine environmental protection with compassionate social care to uplift society from the ground up.
        </p>
      </div>

      {/* Grid of Numbered Pillars - matching design screenshot styling */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pillars.map((pillar) => {
          const IconComp = pillar.icon;
          return (
            <div
              key={pillar.num}
              className="bg-white dark:bg-slate-900 rounded-sm p-6 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-lime-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-xs">
                      {pillar.num}
                    </span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-sm">
                      {pillar.tag}
                    </span>
                  </div>
                  <IconComp className="w-5 h-5 text-lime-600 dark:text-lime-400" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-lime-700 dark:group-hover:text-lime-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-4">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime-500" />
                  Direct Community Execution
                </span>

                <button
                  onClick={() => onOpenDonate(pillar.causeId)}
                  className="px-3.5 py-1.5 rounded-sm bg-slate-100 hover:bg-lime-400 dark:bg-slate-800 dark:hover:bg-lime-400 text-slate-800 hover:text-slate-950 dark:text-slate-200 dark:hover:text-slate-950 text-xs font-bold flex items-center gap-1 transition-all"
                >
                  <span>Support Cause</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
