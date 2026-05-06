import { motion } from 'framer-motion';
import { testimonials } from '../data';
import SectionHeading from './SectionHeading';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Testimonials that build trust with retail and wholesale buyers"
          subtitle="Use short, direct reviews that reassure new customers and keep the sales story easy to scan."
          centered
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="glass-card p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-xl font-black text-white shadow-lg shadow-blue-500/20">
                  “
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-extrabold text-emerald-600">{item.rating}</span>
              </div>
              <p className="mt-6 text-lg font-semibold leading-8 text-slate-800">{item.quote}</p>
              <div className="mt-6 border-t border-blue-100 pt-5">
                <p className="text-sm font-extrabold text-slate-950">{item.name}</p>
                <p className="text-sm text-slate-500">{item.business}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
