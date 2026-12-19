import React from 'react';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="py-16 sm:py-24 border-b border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-[#090f1d]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            07. Credentials
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Certifications
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Verified certificates and completed training credentials will be listed here as they are earned.
          </p>
        </div>

        {CERTIFICATES.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <article
                key={cert.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      Verify Credential
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {cert.assetUrl && (
                    <a
                      href={cert.assetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      View Certificate
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 p-8 text-center max-w-3xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              Currently Building Cloud &amp; DevOps Foundations
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              No fabricated certificates are listed here. As I complete AWS, Linux, Docker, and software engineering certifications, verified credentials and PDFs can be added in{' '}
              <code className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                src/data/portfolioData.ts
              </code>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
