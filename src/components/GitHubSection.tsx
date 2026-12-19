import React from 'react';
import { Code, ExternalLink, FolderGit } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { GitHubIcon } from './Icons';

export const GitHubSection: React.FC = () => {
  const highlightedRepos = PROJECTS.slice(0, 4);

  return (
    <section className="py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-[#090f1d]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-mono text-slate-700 dark:text-slate-300">
                <GitHubIcon className="h-3.5 w-3.5" />
                @rohitgupta1234-gif
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Open Source &amp; GitHub Presence
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                All my C++ DSA solutions, AWS &amp; Docker learning labs, and full-stack or AI/ML project repositories are organized publicly on GitHub.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 px-5 py-3 text-sm font-semibold transition-opacity"
              >
                <GitHubIcon className="h-4 w-4" />
                Visit GitHub Profile
              </a>
              <a
                href={PERSONAL_INFO.links.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-cyan-500/50 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors"
              >
                <FolderGit className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                View Repositories
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlightedRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070b14] p-4 transition-all hover:border-cyan-500/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <Code className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-cyan-500 transition-colors" />
                </div>
                <p className="mt-3 font-semibold text-sm text-slate-900 dark:text-white truncate group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                  {repo.name}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {repo.technologies.slice(0, 3).join(' · ')}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
