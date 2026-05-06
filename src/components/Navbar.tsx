import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2';
import { heroActions, navigation, whatsappLink } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav className="glass-nav section-shell flex items-center justify-between rounded-[28px] px-4 py-3 lg:px-6">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-lg font-black text-white shadow-lg shadow-blue-500/30">
            B
          </div>
          <div>
            <p className="text-sm font-black tracking-[0.24em] text-blue-700">BIZLINK</p>
            <p className="text-xs font-medium text-slate-500">Smart business growth software</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-blue-700">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#contact" className="btn-secondary">
            {heroActions.primary}
          </a>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-primary gap-2">
            <FaWhatsapp className="text-base" />
            {heroActions.secondary}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 text-slate-900 shadow-sm transition hover:-translate-y-0.5 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <HiOutlineXMark className="text-2xl" /> : <HiOutlineBars3 className="text-2xl" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="section-shell mt-3 lg:hidden"
          >
            <div className="glass-card overflow-hidden p-4">
              <div className="grid gap-2">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a href="#contact" onClick={() => setIsOpen(false)} className="btn-secondary w-full">
                  {heroActions.primary}
                </a>
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-primary w-full gap-2">
                  <FaWhatsapp className="text-base" />
                  {heroActions.secondary}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
