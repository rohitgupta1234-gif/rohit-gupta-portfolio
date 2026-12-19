import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';

const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined;

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'not-configured' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!FORM_ENDPOINT) {
      setStatus('not-configured');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Side */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              08. Get In Touch
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Let&apos;s Connect
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              I&apos;m always interested in learning, collaborating on technical projects, and exploring opportunities in cloud computing, DevOps, and software engineering.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-3.5 hover:border-cyan-500/50 transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  <GitHubIcon className="h-5 w-5 text-slate-700 dark:text-slate-200" />
                  GitHub — rohitgupta1234-gif
                </span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-3.5 hover:border-cyan-500/50 transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  <LinkedInIcon className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                  LinkedIn — Rohit Gupta
                </span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-3.5 hover:border-amber-500/50 transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  <LeetCodeIcon className="h-5 w-5 text-amber-500" />
                  LeetCode — Z4zP0oqGtO
                </span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {FORM_ENDPOINT
                    ? 'Messages are delivered via configured form endpoint.'
                    : 'To enable live form delivery, set VITE_CONTACT_FORM_ENDPOINT (e.g., Formspree) in .env. Otherwise, reach out directly via LinkedIn or GitHub.'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Developer Name"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070b14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070b14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Internship opportunity, project collaboration, or technical discussion..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070b14] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              {status === 'not-configured' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Contact form backend is not configured yet (no <code className="font-mono">VITE_CONTACT_FORM_ENDPOINT</code> set). Please connect via{' '}
                    <a
                      href={PERSONAL_INFO.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold"
                    >
                      LinkedIn
                    </a>{' '}
                    so your message isn&apos;t missed.
                  </span>
                </div>
              )}

              {status === 'sent' && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Message sent successfully! Thank you for reaching out.</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Could not send message right now. Please connect via LinkedIn instead.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-60 px-5 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
