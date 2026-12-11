import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-[#FAFAFA]/85 backdrop-blur-md transition-colors dark:border-zinc-800/80 dark:bg-[#090B0E]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand logo & wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
          aria-label="NITHINK home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-700/80 dark:bg-zinc-100">
            {!logoError ? (
              <img
                src={portfolioConfig.assets.logo}
                alt={portfolioConfig.assets.logoAlt}
                width={36}
                height={36}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full object-contain p-0.5"
              />
            ) : (
              <span className="font-display text-xs font-bold text-orange-600">NK</span>
            )}
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#0F1419] dark:text-[#F4F5F7]">
            {portfolioConfig.person.brandName}
          </span>
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {portfolioConfig.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-[#0F1419] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle & mobile menu button */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-orange-500/50 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-zinc-800 dark:bg-[#11151B] dark:text-zinc-300 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 md:hidden dark:border-zinc-800 dark:bg-[#11151B] dark:text-zinc-300"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-zinc-200 bg-[#FAFAFA] px-5 py-4 md:hidden dark:border-zinc-800 dark:bg-[#090B0E]"
        >
          <ul className="flex flex-col gap-1">
            {portfolioConfig.navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#0F1419] dark:text-zinc-300 dark:hover:bg-[#11151B] dark:hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
