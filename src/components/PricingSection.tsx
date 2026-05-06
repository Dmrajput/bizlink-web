import { motion } from 'framer-motion';
import { pricingPlans } from '../data';
import SectionHeading from './SectionHeading';

export default function PricingSection() {
  return (
    <section id="pricing" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Pricing"
          title="Large, clear plans that convert well on desktop and mobile"
          subtitle="Choose a plan that matches your current stage and upgrade as your store grows."
          centered
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -10, scale: 1.01 }}
              className={`glass-card relative overflow-hidden p-8 ${plan.popular ? 'ring-2 ring-blue-500/20 shadow-[0_24px_90px_rgba(37,99,235,0.18)]' : ''}`}
            >
              {plan.popular ? (
                <div className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.24em] text-white shadow-lg shadow-blue-500/25">
                  Most Popular
                </div>
              ) : null}
              <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-blue-700">{plan.name}</p>
              <div className="mt-5 flex items-end gap-2">
                <span className="text-5xl font-black tracking-tight text-slate-950">{plan.price}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{plan.tagline}</p>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a href="#contact" className={`mt-10 inline-flex w-full justify-center rounded-full px-6 py-3 text-sm font-extrabold transition duration-300 ${plan.popular ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-400' : 'border border-blue-200 bg-white/85 text-slate-800 hover:border-blue-300 hover:bg-white'}`}>
                {plan.cta}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
