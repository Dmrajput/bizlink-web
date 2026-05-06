import { motion } from 'framer-motion';
import { features } from '../data';
import SectionHeading from './SectionHeading';

export default function FeaturesSection() {
  return (
    <section id="features" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Features"
          title="Everything a modern business owner needs in one clean app"
          subtitle="From billing and inventory to customer records and analytics, BizLink keeps daily operations simple, accurate, and mobile-ready."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="glass-card group relative overflow-hidden p-6"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-cyan-500/0 opacity-0 transition duration-300 group-hover:from-blue-500/5 group-hover:to-cyan-500/10 group-hover:opacity-100" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-2xl text-white shadow-lg shadow-blue-500/20">
                  <Icon />
                </div>
                <h3 className="relative mt-5 text-xl font-extrabold text-slate-950">{feature.title}</h3>
                <p className="relative mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
                <div className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition group-hover:gap-3">
                  Learn more
                  <span aria-hidden>→</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
