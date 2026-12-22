import { motion } from 'framer-motion';
import { ArrowRight, Check, CloudArrowUp, Crown, DeviceMobile, Storefront } from '@phosphor-icons/react';
import { MYPETTY_PRICING, PRICING_TIERS } from '../data/dronebugData';
import SalesContactIcons from './SalesContactIcons';
import type { PricingTier } from '../types';

function PlanIcon({ id }: { id: string }) {
  const className = 'h-6 w-6';
  if (id === 'dirms-starter') return <Storefront className={className} weight="fill" />;
  if (id === 'dirms-professional') return <CloudArrowUp className={className} weight="fill" />;
  if (id === 'dirms-ultimate') return <DeviceMobile className={className} weight="fill" />;
  if (id === 'dirms-royal-elite') return <Crown className={className} weight="fill" />;
  return <DeviceMobile className={className} weight="fill" />;
}

function PriceCard({ tier, index, onSelect }: { tier: PricingTier; index: number; onSelect: (tier: PricingTier) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border p-5 sm:p-6 shadow-lg transition-shadow hover:shadow-xl ${
        tier.highlighted
          ? 'border-sky-300 dark:border-sky-500/60 bg-gradient-to-b from-sky-50/90 to-white/80 dark:from-sky-950/50 dark:to-slate-900/80 ring-1 ring-sky-400/30'
          : 'border-white/40 dark:border-white/10 bg-white/70 dark:bg-[#07161d]/80'
      }`}
    >
      <div className={`absolute inset-x-0 top-0 h-1 ${tier.highlighted ? 'bg-gradient-to-r from-cyan-400 to-teal-400' : 'bg-gradient-to-r from-sky-400/60 to-transparent'}`} />

      {tier.badge && (
        <span className={`mb-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${
          tier.highlighted
            ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white'
            : 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300'
        }`}>
          {tier.badge}
        </span>
      )}

      <div className="mb-4 flex items-center gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md ${
          tier.highlighted
            ? 'bg-gradient-to-br from-cyan-500 to-teal-500'
            : 'bg-gradient-to-br from-slate-700 to-slate-900 dark:from-sky-800 dark:to-slate-800'
        }`}>
          <PlanIcon id={tier.id} />
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          {tier.product}
        </span>
      </div>

      <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{tier.name}</h3>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className={`${tier.price.includes('-') ? 'text-2xl' : 'text-3xl'} font-extrabold tracking-tight text-zinc-900 dark:text-white`}>{tier.price}</span>
        <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500">{tier.period}</span>
      </div>
      <p className="mt-3 min-h-[96px] text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{tier.description}</p>

      <div className="my-5 h-px bg-zinc-200/80 dark:bg-white/10" />

      <ul className="mb-6 flex-1 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Check size={11} weight="bold" />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <button
        onClick={() => onSelect(tier)}
        className={`flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition-all active:scale-[0.97] ${
          tier.highlighted
            ? 'bg-gradient-to-r from-cyan-500 to-teal-500 hover:shadow-lg hover:shadow-cyan-500/25'
            : 'bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100'
        }`}
      >
        Choose {tier.name}
        <ArrowRight size={15} weight="bold" />
      </button>

      <div className="mt-4 flex items-center justify-center">
        <SalesContactIcons tierName={`DIRMS Storebox ${tier.name}`} price={tier.price} size="sm" />
      </div>
    </motion.div>
  );
}

function MyPettyPricing({ onSelect }: { onSelect: (tier: PricingTier) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="mt-8 overflow-hidden rounded-2xl border border-white/40 bg-gradient-to-br from-slate-900 to-teal-950 p-6 text-white shadow-xl dark:border-white/10 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-200">
            Also available
          </span>
          <h3 className="mt-4 text-2xl font-bold">MyPettyTrading</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-300">
            A simple Android bookkeeper for one business, completely offline. Add more users in the same store when you need them.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {MYPETTY_PRICING.map((tier) => (
            <div key={tier.id} className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{tier.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">{tier.description}</p>
                </div>
                <SalesContactIcons tierName={tier.name} price={tier.price} size="sm" />
              </div>
              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <span className="text-2xl font-extrabold text-cyan-300">{tier.price}</span>
                  <span className="ml-2 text-[11px] text-zinc-400">{tier.period}</span>
                </div>
                <button
                  onClick={() => onSelect(tier)}
                  className="rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-900 transition-all hover:bg-cyan-50 active:scale-95"
                >
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function PricingAndAssessment({ onOpenBooking }: { onOpenBooking: (tier: PricingTier) => void }) {
  return (
    <section id="pricing" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Software pricing
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Pick the setup that fits your business
          </h2>
          <p className="mx-auto max-w-2xl leading-relaxed text-zinc-500 dark:text-zinc-400">
            DIRMS Storebox starts fully offline. Cloud plans add sync and monitoring from one phone. MyPettyTrading stays simple and offline.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_TIERS.map((tier, i) => (
            <PriceCard key={tier.id} tier={tier} index={i} onSelect={onOpenBooking} />
          ))}
        </div>

        <MyPettyPricing onSelect={onOpenBooking} />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-zinc-400 dark:text-zinc-500"
        >
          One-time prices are paid once. Cloud plans renew each year. Need a different setup? Use the message icons on any plan and tell us what your business needs.
        </motion.p>
      </div>
    </section>
  );
}
