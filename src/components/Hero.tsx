import React from 'react';
import {
  ArrowRight,
  Cloud,
  Container,
  GraduationCap,
  MapPin,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 bg-grid-pattern"
    >
      {/* Subtle radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {PERSONAL_INFO.availability}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">
                {PERSONAL_INFO.greeting}
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 dark:from-cyan-400 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent">
                {PERSONAL_INFO.role}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PERSONAL_INFO.heroSummary}
            </p>

            {/* Education Badge */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-3.5 py-2 text-slate-700 dark:text-slate-200 shadow-xs">
                <GraduationCap className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <span className="font-medium">{PERSONAL_INFO.educationShort}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-3.5 py-2 text-slate-600 dark:text-slate-300 shadow-xs">
                <MapPin className="h-4 w-4 text-indigo-500 dark:text-indigo-400 shrink-0" />
                <span>{PERSONAL_INFO.college}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 hover:border-cyan-500/60 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-all hover:-translate-y-0.5"
              >
                Connect With Me
              </a>

              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 hover:border-cyan-500/60 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-all hover:-translate-y-0.5"
              >
                <GitHubIcon className="h-4 w-4" />
                View GitHub
              </a>
            </div>

            {/* Social Icon Links */}
            <div className="flex items-center gap-3 pt-1">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Profiles:
              </span>
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rohit Gupta on GitHub"
                title="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rohit Gupta on LinkedIn"
                title="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rohit Gupta on LeetCode"
                title="LeetCode"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                <LeetCodeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Developer & Cloud Architecture Illustration */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0d1424]/95 p-5 shadow-xl backdrop-blur-sm">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-cyan-500" />
                  rohit@abes-cse:~
                </span>
              </div>

              {/* Terminal Commands */}
              <div className="font-mono text-xs sm:text-sm space-y-2.5 text-slate-700 dark:text-slate-300">
                <div>
                  <span className="text-cyan-600 dark:text-cyan-400">$</span>{' '}
                  <span className="text-slate-900 dark:text-white font-medium">
                    whoami --focus
                  </span>
                  <p className="mt-1 pl-3 text-slate-600 dark:text-slate-400">
                    B.Tech CSE (2025–2029) · C++ DSA · AWS · Docker
                  </p>
                </div>

                <div>
                  <span className="text-cyan-600 dark:text-cyan-400">$</span>{' '}
                  <span className="text-slate-900 dark:text-white font-medium">
                    docker build -t lab-app .
                  </span>
                  <p className="mt-1 pl-3 text-emerald-600 dark:text-emerald-400">
                    ✓ Container image ready for local testing
                  </p>
                </div>

                <div>
                  <span className="text-cyan-600 dark:text-cyan-400">$</span>{' '}
                  <span className="text-slate-900 dark:text-white font-medium">
                    terraform validate
                  </span>
                  <p className="mt-1 pl-3 text-sky-600 dark:text-sky-400">
                    ✓ VPC, Subnets &amp; Security Groups configured
                  </p>
                </div>
              </div>

              {/* Mini Cloud Infrastructure Diagram */}
              <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-slate-50 dark:bg-[#070b14]/80 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Learning Stack Architecture
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2.5 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-2.5">
                    <Cloud className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        AWS VPC
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        EC2 · S3 · Subnets
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-indigo-500/20 bg-indigo-500/5 p-2.5">
                    <Container className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        Containers
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Docker · Linux
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-sky-500/20 bg-sky-500/5 p-2.5">
                    <Server className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        Backend
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Node.js · SQLite
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-2.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        C++ &amp; DSA
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Problem Solving
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
