import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { phoneNumber, whatsappLink } from '../data';
import SectionHeading from './SectionHeading';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact / Demo"
          title="Book a demo and see BizLink in action"
          subtitle="Add your details below or contact us instantly on WhatsApp to get started quickly."
          centered
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-card p-8"
          >
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-blue-700">Talk to us</p>
            <h3 className="mt-4 text-3xl font-black tracking-tight text-slate-950">Need a quick demo for your shop?</h3>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Contact our team on WhatsApp or call us directly at the number below. We’ll help you choose the right BizLink plan for your business.
            </p>

            <div className="mt-8 space-y-4">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-primary w-full gap-2 text-base">
                <FaWhatsapp className="text-lg" />
                WhatsApp Demo Request
              </a>
              <a href={`tel:${phoneNumber}`} className="btn-secondary w-full text-base">
                Call Now: {phoneNumber}
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Fast setup for retail shops',
                'Ideal for wholesale and local stores',
                'Mobile friendly demo flow',
                'Simple onboarding support',
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-blue-100 bg-white/80 px-4 py-4 text-sm font-semibold text-slate-700 shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
            className="glass-card p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Name
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Shop Name
                <input
                  type="text"
                  required
                  placeholder="Store / business name"
                  className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Mobile Number
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                City
                <input
                  type="text"
                  required
                  placeholder="Your city"
                  className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
                />
              </label>
            </div>

            <label className="mt-5 grid gap-2 text-sm font-semibold text-slate-700">
              Business Need
              <textarea
                rows={4}
                placeholder="Tell us what you want to manage better..."
                className="rounded-3xl border border-blue-100 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <button type="submit" className="btn-primary mt-6 w-full text-base">
              Book My Free Demo
            </button>

            {submitted ? (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                Thanks. Your demo request has been captured for the landing page preview.
              </div>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
