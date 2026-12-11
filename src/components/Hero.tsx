import { ArrowDownRight, Mail } from 'lucide-react';
import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Positioning & Actions */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
              <span>{portfolioConfig.person.location}</span>
              <span aria-hidden="true">·</span>
              <span>B.E. Computer Science</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-orange-600 dark:text-orange-400">
                {portfolioConfig.person.brandName}
              </span>
            </p>

            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0F1419] sm:text-5xl lg:text-[3.5rem] dark:text-[#F4F5F7]"
            >
              {portfolioConfig.person.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              {portfolioConfig.person.subline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:bg-orange-500 dark:text-zinc-950 dark:hover:bg-orange-400"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F1419] transition-colors duration-150 hover:border-orange-500/60 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-zinc-700 dark:bg-[#11151B] dark:text-[#F4F5F7] dark:hover:border-orange-500/60 dark:hover:text-orange-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              {/* Social icon links */}
              <div className="ml-1 flex items-center gap-2">
                <a
                  href={portfolioConfig.person.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-orange-500/60 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-zinc-800 dark:bg-[#11151B] dark:text-zinc-300 dark:hover:border-orange-500/60 dark:hover:text-orange-400"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={portfolioConfig.person.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-orange-500/60 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-zinc-800 dark:bg-[#11151B] dark:text-zinc-300 dark:hover:border-orange-500/60 dark:hover:text-orange-400"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Motto displayed with quiet editorial restraint */}
            <div className="mt-10 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Motto —{' '}
                <span className="font-medium italic text-zinc-800 dark:text-zinc-200">
                  “{portfolioConfig.person.motto}”
                </span>
              </p>
            </div>
          </div>

          {/* Right column: Portrait with soft accent ring */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
              <div className="aspect-[4/4.3] overflow-hidden rounded-2xl bg-zinc-200 ring-2 ring-orange-500/45 ring-offset-4 ring-offset-[#FAFAFA] dark:bg-[#161B23] dark:ring-orange-500/50 dark:ring-offset-[#090B0E]">
                {!photoError ? (
                  <img
                    src={portfolioConfig.assets.profilePhoto}
                    alt={portfolioConfig.assets.profilePhotoAlt}
                    width={680}
                    height={730}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-100 p-6 text-center dark:bg-[#11151B]">
                    <span className="font-display text-3xl font-bold text-orange-500">NK</span>
                    <span className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                      {portfolioConfig.person.name}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
