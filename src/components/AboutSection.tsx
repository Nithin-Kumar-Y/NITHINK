import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { Reveal } from './Reveal';

export function AboutSection() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-orange-600 dark:text-orange-400">About</p>
          <h2
            id="about-heading"
            className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#0F1419] sm:text-4xl dark:text-[#F4F5F7]"
          >
            {portfolioConfig.about.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Reused photo in About section */}
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-[#11151B]">
              <div className="aspect-[4/4.2] overflow-hidden">
                {!photoError ? (
                  <img
                    src={portfolioConfig.assets.profilePhoto}
                    alt={portfolioConfig.assets.profilePhotoAlt}
                    width={480}
                    height={504}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-zinc-500">
                    {portfolioConfig.person.name}
                  </div>
                )}
              </div>
              <div className="border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <p className="text-sm font-semibold text-[#0F1419] dark:text-[#F4F5F7]">
                  {portfolioConfig.person.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  JSS Science and Technology University, Mysuru
                </p>
              </div>
            </div>
          </Reveal>

          {/* Story + Focus areas */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {portfolioConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[68ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80">
              <h3 className="text-sm font-semibold text-[#0F1419] dark:text-[#F4F5F7]">
                Core Technical Interests
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {portfolioConfig.about.interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-center gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-xs bg-orange-600 dark:bg-orange-400"
                      aria-hidden="true"
                    />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Full-width 4-card Quick-Stat Strip */}
        <Reveal delay={0.12} className="mt-12">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {portfolioConfig.about.quickStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-zinc-200 bg-white p-5 transition-colors dark:border-zinc-800 dark:bg-[#11151B]"
              >
                <p className="font-mono text-2xl font-semibold tracking-tight text-[#0F1419] tabular-nums sm:text-3xl dark:text-[#F4F5F7]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{stat.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
