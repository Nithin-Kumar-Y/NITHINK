import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/70 py-12 dark:border-zinc-800/80 dark:bg-[#0D1015]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Logo + Motto */}
          <div className="flex items-center gap-3.5">
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-700/80 dark:bg-zinc-100"
            >
              {!logoError ? (
                <img
                  src={portfolioConfig.assets.logo}
                  alt={portfolioConfig.assets.logoAlt}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-contain p-0.5"
                />
              ) : (
                <span className="font-display text-sm font-bold text-orange-600">NK</span>
              )}
            </a>

            <div>
              <p className="font-display text-base font-bold tracking-tight text-[#0F1419] dark:text-[#F4F5F7]">
                {portfolioConfig.person.brandName}
              </p>
              <p className="mt-0.5 text-xs italic text-zinc-500 dark:text-zinc-400">
                “{portfolioConfig.person.motto}”
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {portfolioConfig.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-zinc-600 transition-colors hover:text-[#0F1419] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {portfolioConfig.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
