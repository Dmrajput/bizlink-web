import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { heroBadges, heroActions, stats, whatsappLink } from '../data';
import AnimatedCounter from './AnimatedCounter';
import dashboardImg from '../assets/bizlink-dashboard.png';

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-10 lg:pt-16">
      <div className="absolute inset-x-0 top-0 -z-10 h-full border-grid opacity-70" />
      <div className="absolute left-10 top-24 -z-10 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="absolute right-4 top-20 -z-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="section-shell grid items-center gap-14 pb-16 lg:grid-cols-2 lg:gap-16 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">Built for Gujarati business owners</span>
          <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-balance text-slate-950 sm:text-6xl lg:text-7xl">
            Manage Your Business Smarter with BizLink
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Stock management, billing, sales tracking and customer management in one powerful app.
          </p>
          <p className="mt-4 max-w-2xl text-sm font-semibold text-slate-500">
            Built for retail shops, small businesses, wholesalers, and local stores that want a premium, fast, mobile-first workflow.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary text-base">
              {heroActions.primary}
            </a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-secondary gap-2 text-base">
              <FaWhatsapp className="text-lg text-emerald-500" />
              {heroActions.secondary}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {heroBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="glass-card p-5">
                <p className="text-sm font-semibold text-slate-500">{item.label}</p>
                <p className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative"
        >
          <div className="glass-card shine relative overflow-hidden p-4 sm:p-6">
            <div className="flex items-center justify-between rounded-3xl border border-blue-100 bg-white/80 px-4 py-3 shadow-sm">
              <div>
                <p className="text-sm font-bold text-slate-900">BizLink Dashboard Preview</p>
                <p className="text-xs text-slate-500">Live store overview and quick actions</p>
              </div>
              <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-extrabold text-emerald-600">
                Online
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-[26px] border border-blue-100 bg-[#eaf3ff] p-3 shadow-inner">
              <img
                src={dashboardImg}
                alt="BizLink dashboard preview"
                className="h-auto w-full rounded-[22px] object-cover shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Today Sales', value: '₹48,920', tone: 'from-blue-600 to-cyan-500' },
                { label: 'Low Stock Alerts', value: '08 Items', tone: 'from-emerald-500 to-teal-400' },
                { label: 'Pending Orders', value: '12 Orders', tone: 'from-slate-700 to-slate-500' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-3xl border border-white/70 bg-white/90 p-4 shadow-[0_18px_35px_rgba(15,23,42,0.08)]"
                >
                  <div className={`h-2 w-14 rounded-full bg-gradient-to-r ${item.tone}`} />
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-slate-500">{item.label}</p>
                  <p className="mt-2 text-xl font-black text-slate-950">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="absolute -left-3 top-10 hidden rounded-3xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_18px_40px_rgba(15,23,42,0.14)] lg:block"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-blue-600">Fast Billing</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">Bill created in seconds</p>
          </motion.div>

          <motion.div
            className="absolute -right-2 bottom-8 hidden rounded-3xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_18px_40px_rgba(15,23,42,0.14)] lg:block"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-600">Daily Reports</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">Instant business insights</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
