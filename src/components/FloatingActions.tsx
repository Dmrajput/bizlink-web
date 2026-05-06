import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappLink } from '../data';

export function FloatingWhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.4 }}
      className="fixed bottom-6 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-2xl text-white shadow-[0_20px_50px_rgba(16,185,129,0.35)] transition hover:-translate-y-1 hover:bg-emerald-400 sm:bottom-8 sm:right-8"
      aria-label="Contact on WhatsApp"
    >
      <FaWhatsapp />
    </motion.a>
  );
}

export function MobileStickyDemoButton() {
  return (
    <div className="fixed inset-x-4 bottom-4 z-40 lg:hidden">
      <a href="#contact" className="btn-primary w-full justify-center py-4 text-base shadow-[0_18px_40px_rgba(16,185,129,0.32)]">
        Start Demo
      </a>
    </div>
  );
}
