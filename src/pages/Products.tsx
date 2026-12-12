import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DIRMS_META, DSMS_META, MYPETTYTRADING_META } from '../data/productsData';

export default function Products() {
  useEffect(() => {
    document.title = 'Our Products — DIRMS, DSMS & MyPettyTrading | DroneBug Technologies';
  }, []);

  return (
    <div className="pt-28 sm:pt-32 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-semibold tracking-wider uppercase text-sky-600 dark:text-sky-400 mb-3">
            Our Products
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            Software That Pays for Itself
          </h1>
          <p className="max-w-xl mx-auto text-zinc-500 dark:text-zinc-400">
            Lightweight, offline-first desktop and mobile tools built for Nigerian businesses — no cloud bills, no internet dependency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* DIRMS card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative backdrop-blur-xl bg-white/70 dark:bg-[#07161d]/80 border border-white/30 dark:border-white/10 rounded-2xl p-7 shadow-lg overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-teal-500" />
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-4">
              AVAILABLE · {DIRMS_META.license} · {DIRMS_META.latestVersion} {DIRMS_META.latestTag.toUpperCase()}
            </span>
            <div className="flex items-start gap-4 mb-3">
              <img src={DIRMS_META.icon} alt="DIRMS logo" loading="lazy" className="h-16 w-16 rounded-2xl object-cover shadow-md" />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                  {DIRMS_META.shortName}
                </h2>
                <p className="text-sm font-medium text-sky-600 dark:text-sky-400">{DIRMS_META.name}</p>
              </div>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">{DIRMS_META.tagline} {DIRMS_META.stack}.</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products/dirms"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full hover:shadow-lg hover:shadow-sky-500/25 transition-all active:scale-[0.97]"
              >
                Read the Review
              </Link>
              <Link
                to="/documentation"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-900/30 rounded-full hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-all active:scale-[0.97]"
              >
                Read the Guide
              </Link>
              <a
                href={DIRMS_META.downloadLatest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 backdrop-blur-xl bg-white/60 dark:bg-[#07161d]/70 border border-white/30 dark:border-white/10 rounded-full hover:bg-white/80 transition-all active:scale-[0.97]"
              >
                Download .exe
              </a>
            </div>
          </motion.div>

          {/* DSMS card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative backdrop-blur-xl bg-white/70 dark:bg-[#07161d]/80 border border-white/30 dark:border-white/10 rounded-2xl p-7 shadow-lg overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400" />
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 mb-4">
              COMING SOON
            </span>
            <div className="flex items-start gap-4 mb-3">
              <img src={DSMS_META.icon} alt="DSMS logo" loading="lazy" className="h-16 w-16 rounded-2xl object-cover shadow-md" />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">{DSMS_META.shortName}</h2>
                <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{DSMS_META.name}</p>
              </div>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">{DSMS_META.tagline} {DSMS_META.pillars.join(' · ')}.</p>
            <Link
              to="/products/dsms"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full hover:shadow-lg hover:shadow-emerald-500/25 transition-all active:scale-[0.97]"
            >
              See What's Coming
            </Link>
          </motion.div>

          {/* MyPettyTrading card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative backdrop-blur-xl bg-white/70 dark:bg-[#07161d]/80 border border-white/30 dark:border-white/10 rounded-2xl p-7 shadow-lg overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-400" />
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-4">
              AVAILABLE · {MYPETTYTRADING_META.platform}
            </span>
            <div className="flex items-start gap-4 mb-3">
              <img src={MYPETTYTRADING_META.icon} alt="MyPettyTrading app icon" loading="lazy" className="h-16 w-16 rounded-2xl object-cover shadow-md" />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">{MYPETTYTRADING_META.shortName}</h2>
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Android Pocket Bookkeeper</p>
              </div>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">{MYPETTYTRADING_META.tagline}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products/mypettytrading"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 rounded-full hover:shadow-lg hover:shadow-orange-500/25 transition-all active:scale-[0.97]"
              >
                Read the Review
              </Link>
              <Link
                to="/privacy-policy"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 backdrop-blur-xl bg-white/60 dark:bg-[#07161d]/70 border border-white/30 dark:border-white/10 rounded-full hover:bg-white/80 transition-all active:scale-[0.97]"
              >
                Privacy Policy
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-2">More software by DroneBug</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
            Focused tools for hospitality, ledgers, Android retail, personal finance, reporting and publishing.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { to: '/products/desktop-hotel-management', name: 'Desktop Hotel Management(Offline first)', desc: 'Hotel management for Windows — front desk, rooms, housekeeping, guests and billing.' },
              { to: '/products/dronebug-business-ledger', name: 'DroneBug Business Ledger', desc: 'A private offline ledger with one continuous book per business and dated reports.' },
              { to: '/products/customized-android-business-app', name: 'Customized android business app(Offline first)', desc: 'Offline Android point of sale, stock control and installment collections.' },
              { to: '/products/bizadvisor', name: 'BizAdvisor', desc: 'Offline Android income and expense tracking with analysis. Live preview available.' },
              { to: '/products/business-pilot-ai', name: 'Business Pilot AI', desc: 'Report gathering, file organisation and AI-powered summaries for teams.' },
              { to: '/products/jm-news-cms', name: 'JM News CMS', desc: 'Publishing platform with customisable themes and full editorial controls.' },
              { to: '/products/mobile-sheet-tool', name: 'Mobile Sheet Tool(offline)', desc: 'Android member registry with sheet import, export and A4 letterhead reports.' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group block rounded-2xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-[#07161d]/70 p-5 hover:bg-white/80 dark:hover:bg-[#0b2029]/80 transition-colors"
              >
                <h3 className="text-base font-semibold text-zinc-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{item.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/solutions" className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full">
              Explore solutions
            </Link>
            <Link to="/solutions/android-inventory-app" className="inline-flex items-center px-6 py-3 text-sm font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/30 rounded-full">
              Android inventory apps
            </Link>
            <Link to="/solutions/pos-system-for-pc" className="inline-flex items-center px-6 py-3 text-sm font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/30 rounded-full">
              POS systems for PC
            </Link>
            <Link to="/resources" className="inline-flex items-center px-6 py-3 text-sm font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/30 rounded-full">
              Read the guides
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
