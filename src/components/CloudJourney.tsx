import React from 'react';
import { ArrowRight, Cloud, Container, GitBranch, Laptop, Server, Workflow } from 'lucide-react';
import { CLOUD_JOURNEY_STEPS, PIPELINE_STAGES } from '../data/portfolioData';

const stageIcons = [
  <Laptop className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />,
  <GitBranch className="h-5 w-5 text-sky-600 dark:text-sky-400" />,
  <Workflow className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
  <Container className="h-5 w-5 text-violet-600 dark:text-violet-400" />,
  <Cloud className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
];

export const CloudJourney: React.FC = () => {
  return (
    <section
      id="cloud-devops"
      className="py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-[#090f1d]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            04. Cloud &amp; Automation Roadmap
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            My Cloud &amp; DevOps Journey
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            I am developing practical cloud and automation skills through structured learning, architecture notes, and hands-on lab exercises. Each milestone below represents an active area of study and experimentation.
          </p>
        </div>

        {/* Infrastructure Workflow Diagram */}
        <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 shadow-xs">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200 font-mono">
                Target Delivery Workflow
              </h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              End-to-end automation concept
            </span>
          </div>

          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:justify-between">
            {PIPELINE_STAGES.map((stage, index) => (
              <React.Fragment key={stage.label}>
                <div className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070b14] p-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    {stageIcons[index]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {stage.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {stage.sublabel}
                    </p>
                  </div>
                </div>

                {index < PIPELINE_STAGES.length - 1 && (
                  <div className="flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                    <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Learning Milestones Timeline */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLOUD_JOURNEY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 transition-colors hover:border-cyan-500/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">
                  MILESTONE {item.step}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium border ${
                    item.status === 'Active'
                      ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                      : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b1220] px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
