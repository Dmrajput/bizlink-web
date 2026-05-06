import { motion } from 'framer-motion';
import { screenshots } from '../data';
import SectionHeading from './SectionHeading';

export default function ScreenshotsSection() {
  return (
    <section id="screenshots" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="App Screenshots"
          title="A clean gallery that shows the app experience fast"
          subtitle="Use the mock screenshots below to help business owners visualize the dashboard, billing flow, reports, and customer management."
        />

        <div className="mt-12 flex gap-5 overflow-x-auto pb-3 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:overflow-visible">
          {screenshots.map((screen, index) => (
            <motion.article
              key={screen.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass-card min-w-[280px] snap-start overflow-hidden p-4 lg:min-w-0"
            >
              <div className="overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-inner">
                <img src={screen.image} alt={screen.title} className="h-64 w-full object-cover transition duration-500 hover:scale-105" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-slate-950">{screen.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{screen.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
