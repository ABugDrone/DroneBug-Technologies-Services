import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from '@phosphor-icons/react';
import type { SitePage } from '../data/siteContent';

const KIND_LABEL: Record<SitePage['kind'], string> = {
  existing: 'Overview',
  collection: 'Overview',
  service: 'What we build',
  product: 'Software',
  article: 'Guide',
};

/** Shared renderer for the solution, product and guide pages. */
export default function ContentPage({ page }: { page: SitePage }) {
  useEffect(() => {
    document.title = page.title;
  }, [page.title]);

  return (
    <div className="pt-28 sm:pt-32 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-sky-600 dark:text-sky-400">
              {KIND_LABEL[page.kind]}
            </span>
            {page.availability && (
              <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">
                {page.availability}
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-5 leading-tight">
            {page.h1}
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed mb-10">
            {page.lede}
          </p>
        </motion.div>

        <div className="space-y-6">
          {page.sections.map((section, i) => (
            <motion.section
              key={section.h2}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              className="backdrop-blur-xl bg-white/70 dark:bg-[#07161d]/80 border border-white/30 dark:border-white/10 rounded-2xl p-6 sm:p-8 shadow-lg"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-3">{section.h2}</h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">{section.body}</p>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                      <CheckCircle size={17} weight="fill" className="mt-0.5 shrink-0 text-teal-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.section>
          ))}
        </div>

        {page.demoUrl && (
          <section className="mt-10 rounded-2xl border border-purple-300/40 dark:border-purple-400/20 bg-purple-50/70 dark:bg-purple-950/20 p-8 sm:p-10">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-3">Try the live demo</h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed mb-5">
              Open Biz Advisor in a new tab:{' '}
              <a
                href={page.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-purple-700 dark:text-purple-300 underline underline-offset-4 break-all"
              >
                {page.demoUrl}
              </a>
            </p>
            <a
              href={page.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-fuchsia-500 rounded-full hover:shadow-lg hover:shadow-purple-500/25 transition-all active:scale-[0.97]"
            >
              Try demo
            </a>
          </section>
        )}

        <section className="mt-10 rounded-2xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-[#07161d]/70 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">Explore more</h2>
          <div className="flex flex-wrap gap-2.5">
            {page.links.map((link) =>
              link.href.startsWith('/#') || link.href.startsWith('http') ? (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/30 rounded-full hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors"
                >
                  {link.text} <ArrowRight size={14} />
                </a>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/30 rounded-full hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors"
                >
                  {link.text} <ArrowRight size={14} />
                </Link>
              ),
            )}
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          {page.cta ? (
            <a
              href={page.cta.href}
              target={page.cta.href.startsWith('http') ? '_blank' : undefined}
              rel={page.cta.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full hover:shadow-lg hover:shadow-sky-500/25 transition-all active:scale-[0.97]"
            >
              {page.cta.label}
            </a>
          ) : (
            <a
              href="/#pricing"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full hover:shadow-lg hover:shadow-sky-500/25 transition-all active:scale-[0.97]"
            >
              Book a consultation
            </a>
          )}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 bg-white/60 dark:bg-[#07161d]/70 border border-white/30 dark:border-white/10 rounded-full hover:bg-white/80 transition-all active:scale-[0.97]"
          >
            See all software
          </Link>
        </div>
      </div>
    </div>
  );
}
