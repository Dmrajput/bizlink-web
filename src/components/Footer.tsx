import { FaWhatsapp } from 'react-icons/fa6';
import { footerHighlights, quickLinks, whatsappLink } from '../data';

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-blue-100/80 bg-white/70 backdrop-blur-xl">
      <div className="section-shell section-pad pb-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr_0.85fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-lg font-black text-white shadow-lg shadow-blue-500/30">
                B
              </div>
              <div>
                <p className="text-sm font-black tracking-[0.24em] text-blue-700">BIZLINK</p>
                <p className="text-xs font-medium text-slate-500">Smart business growth software</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
              BizLink is built for Indian retail, wholesale, and local business owners who need a premium, mobile-friendly way to manage operations.
            </p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-primary mt-6 inline-flex gap-2">
              <FaWhatsapp className="text-lg" />
              WhatsApp Us
            </a>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-slate-500">Quick Links</p>
            <div className="mt-5 grid gap-3">
              {quickLinks.map((item) => (
                <a key={item.href} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-blue-700">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-slate-500">Highlights</p>
            <div className="mt-5 grid gap-3">
              {footerHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon />
                    </span>
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-blue-100 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026 BizLink. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#features" className="transition hover:text-blue-700">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-blue-700">
              Pricing
            </a>
            <a href="#contact" className="transition hover:text-blue-700">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
