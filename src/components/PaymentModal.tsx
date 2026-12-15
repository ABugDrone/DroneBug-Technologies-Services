import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ShieldCheck, X } from '@phosphor-icons/react';
import SalesContactIcons from './SalesContactIcons';
import type { PricingTier } from '../types';

export default function PaymentModal({ tier, onClose }: { tier: PricingTier; onClose: () => void }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const hasCheckout = Boolean(tier.checkoutUrl);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-3 sm:p-6">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/30 bg-white/95 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/95"
      >
        <div className="relative bg-gradient-to-br from-sky-600 via-cyan-600 to-teal-500 p-6 text-white">
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 transition-colors hover:bg-white/25"
          >
            <X size={18} weight="bold" />
          </button>
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <ShieldCheck size={14} weight="fill" />
            Secure order
          </span>
          <h3 className="text-xl font-bold">{tier.product ? `${tier.product} ${tier.name}` : tier.name}</h3>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">{tier.price}</span>
            <span className="text-sm text-white/80">{tier.period}</span>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800/50">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-400">What is included</p>
            {tier.features.length > 0 ? (
              <ul className="space-y-2">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    <span className="mt-0.5 text-emerald-500"><Check size={15} weight="bold" /></span>
                    {feature}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{tier.description}</p>
            )}
          </div>

          {hasCheckout ? (
            showCheckout ? (
              <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <div className="flex items-center justify-between bg-zinc-900 px-4 py-3 text-white">
                  <span className="text-sm font-semibold">Secure payment</span>
                  <button onClick={() => setShowCheckout(false)} className="text-xs text-zinc-300 hover:text-white">
                    Back to summary
                  </button>
                </div>
                <iframe
                  src={tier.checkoutUrl}
                  title="Secure payment"
                  className="h-[480px] w-full border-0 bg-white"
                  allow="payment"
                />
              </div>
            ) : (
              <button
                onClick={() => setShowCheckout(true)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 py-3 text-sm font-bold text-white transition-all hover:shadow-lg hover:shadow-cyan-500/25 active:scale-[0.98]"
              >
                Continue to payment
                <ArrowRight size={16} weight="bold" />
              </button>
            )
          ) : (
            <p className="rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm leading-relaxed text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100">
              Send a message with the icons below to confirm this order. We will reply with your payment link and activation steps.
            </p>
          )}

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 p-4 dark:border-zinc-700">
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">Need help with this plan?</p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">We will reply with the next steps.</p>
            </div>
            <SalesContactIcons tierName={tier.product ? `${tier.product} ${tier.name}` : tier.name} price={tier.price} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
