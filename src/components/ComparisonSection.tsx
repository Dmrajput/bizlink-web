import { motion } from 'framer-motion';
import { comparisonRows } from '../data';
import SectionHeading from './SectionHeading';

export default function ComparisonSection() {
  return (
    <section id="why" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why Choose BizLink"
          title="Traditional method vs BizLink"
          subtitle="Show the time and clarity advantage in a simple comparison table that converts well for local business owners."
          centered
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card mt-12 overflow-hidden"
        >
          <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-blue-100 bg-white/80 px-5 py-4 text-sm font-extrabold uppercase tracking-[0.22em] text-slate-500 sm:px-8">
            <div>Feature</div>
            <div>Traditional Method</div>
            <div className="text-blue-700">BizLink</div>
          </div>
          <div className="divide-y divide-blue-100">
            {comparisonRows.map((row) => (
              <div key={row.label} className="grid grid-cols-[1.1fr_1fr_1fr] gap-4 px-5 py-5 text-sm sm:px-8">
                <div className="font-extrabold text-slate-900">{row.label}</div>
                <div className="leading-7 text-slate-600">{row.traditional}</div>
                <div className="leading-7 font-semibold text-emerald-700">{row.bizlink}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
