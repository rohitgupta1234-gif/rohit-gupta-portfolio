import React from 'react';
import { Cloud, Code2, Cpu } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  'problem-solving': <Code2 className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />,
  'cloud-computing': <Cloud className="h-5 w-5 text-sky-600 dark:text-sky-400" />,
  'devops-automation': <Cpu className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            01. Background
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            About Me
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              I am a <strong className="text-slate-900 dark:text-white font-semibold">B.Tech Computer Science and Engineering</strong> student at{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">ABES Engineering College, Ghaziabad</strong>, admitted in 2025 and expecting to graduate in 2029.
            </p>
            <p>
              Right now, my focus is on strengthening my core programming and software engineering fundamentals while building practical, hands-on experience. I practice Data Structures and Algorithms regularly in <strong className="text-slate-900 dark:text-white font-semibold">C++</strong> to sharpen my problem-solving skills.
            </p>
            <p>
              Alongside DSA, I am actively learning <strong className="text-slate-900 dark:text-white font-semibold">AWS Cloud</strong> and cloud networking concepts, exploring <strong className="text-slate-900 dark:text-white font-semibold">Docker</strong>, <strong className="text-slate-900 dark:text-white font-semibold">Linux</strong>, and DevOps automation, and building web and full-stack projects to apply what I learn. My goal is to contribute to real-world engineering teams and grow through cloud, DevOps, and software development internships.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 transition-colors hover:border-cyan-500/40"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70">
                    {iconMap[item.id]}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
