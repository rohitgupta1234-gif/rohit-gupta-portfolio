import React from 'react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            06. Academic Background
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Education
          </h2>
        </div>

        <div className="mt-10 relative pl-6 sm:pl-8 border-l-2 border-cyan-500/40">
          <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan-500 bg-white dark:bg-[#070b14]" />

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8 max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                <GraduationCap className="h-3.5 w-3.5" />
                {PERSONAL_INFO.status}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5" />
                {PERSONAL_INFO.duration}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {PERSONAL_INFO.degree}
            </h3>
            <p className="mt-1 text-base font-medium text-cyan-600 dark:text-cyan-400">
              {PERSONAL_INFO.branch}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-slate-400" />
                {PERSONAL_INFO.college}
              </span>
              <span className="font-mono text-xs rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-slate-700 dark:text-slate-300">
                {PERSONAL_INFO.educationShort}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
