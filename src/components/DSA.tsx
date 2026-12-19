import React from 'react';
import { Braces, CheckCircle2, ExternalLink } from 'lucide-react';
import { DSA_REPO_STATS, DSA_TOPICS, PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon } from './Icons';

export const DSA: React.FC = () => {
  return (
    <section id="dsa" className="py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Side */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              05. Problem Solving
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Data Structures &amp; Algorithms
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              I regularly practice programming problems in C++ to improve my logical thinking, problem-solving ability, and understanding of fundamental data structures and algorithms.
            </p>

            {/* Verified Repository Breakdown */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Braces className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    C++ Solutions Repository
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  {DSA_REPO_STATS.total} Tracked
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    {DSA_REPO_STATS.easy}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Easy</p>
                </div>
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                  <p className="text-lg font-bold text-amber-600 dark:text-amber-400">
                    {DSA_REPO_STATS.medium}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Medium</p>
                </div>
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3">
                  <p className="text-lg font-bold text-rose-600 dark:text-rose-400">
                    {DSA_REPO_STATS.hard}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Hard</p>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                {DSA_REPO_STATS.sourceLabel}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <LeetCodeIcon className="h-4 w-4" />
                Explore My LeetCode Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://github.com/rohitgupta1234-gif/ALWAYS_PRACTICE_DSA_QUESTION"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 hover:border-cyan-500/50 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                View C++ Solutions
              </a>
            </div>
          </div>

          {/* Right Side: Topic Cards */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
                Core DSA Topics Practiced
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DSA_TOPICS.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b1220] px-3.5 py-3 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-cyan-500/40"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
