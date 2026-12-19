import React from 'react';
import { Cloud, Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SkillItem } from '../data/portfolioData';

const categoryIcons: Record<string, React.ReactNode> = {
  programming: <Code2 className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />,
  cloud: <Cloud className="h-5 w-5 text-sky-600 dark:text-sky-400" />,
  devops: <Wrench className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
  web: <Globe className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
  databases: <Database className="h-5 w-5 text-violet-600 dark:text-violet-400" />,
};

const levelStyles: Record<SkillItem['level'], string> = {
  'Using in Projects':
    'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Practicing:
    'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  Learning:
    'border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              02. Technical Toolkit
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Technologies I use in projects, practice regularly, or am actively learning through labs and coursework.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className={`rounded-full border px-2.5 py-1 font-medium ${levelStyles['Using in Projects']}`}>
              Using in Projects
            </span>
            <span className={`rounded-full border px-2.5 py-1 font-medium ${levelStyles['Practicing']}`}>
              Practicing
            </span>
            <span className={`rounded-full border px-2.5 py-1 font-medium ${levelStyles['Learning']}`}>
              Learning
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 transition-all hover:border-cyan-500/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/70">
                  {categoryIcons[category.id]}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b1220] px-3 py-1.5 text-sm"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {skill.name}
                    </span>
                    <span
                      className={`rounded-full border px-1.5 py-0.5 text-[10px] font-medium ${levelStyles[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
