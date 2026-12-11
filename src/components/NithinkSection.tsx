import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { portfolioConfig, type ContactTopic } from '../config/portfolio';
import { Reveal } from './Reveal';

interface NithinkSectionProps {
  onSelectContactTopic: (topic: ContactTopic) => void;
}

export function NithinkSection({ onSelectContactTopic }: NithinkSectionProps) {
  const [logoError, setLogoError] = useState(false);

  const handleBranchCta = (topic: ContactTopic) => {
    onSelectContactTopic(topic);
  };

  return (
    <section
      id="nithink"
      aria-labelledby="nithink-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#0D1015]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Company header with logo, tagline, and motto */}
        <Reveal>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 dark:border-zinc-700/80 dark:bg-zinc-100">
              {!logoError ? (
                <img
                  src={portfolioConfig.assets.logo}
                  alt={portfolioConfig.assets.logoAlt}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="font-display text-2xl font-bold text-orange-600">NK</span>
              )}
            </div>

            <div>
              <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                Company &amp; Foundation
              </p>
              <h2
                id="nithink-heading"
                className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F1419] sm:text-4xl dark:text-[#F4F5F7]"
              >
                {portfolioConfig.nithink.name}
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
                {portfolioConfig.nithink.tagline}
              </p>
              <p className="mt-2 text-sm italic text-zinc-500 dark:text-zinc-400">
                “{portfolioConfig.nithink.motto}”
              </p>
            </div>
          </div>
        </Reveal>

        {/* Two branch cards side by side */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {portfolioConfig.nithink.branches.map((branch, idx) => (
            <Reveal key={branch.id} delay={idx * 0.08} className="flex">
              <article className="flex w-full flex-col justify-between rounded-xl border border-zinc-200 bg-white p-7 transition-colors dark:border-zinc-800 dark:bg-[#11151B]">
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {branch.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F1419] dark:text-[#F4F5F7]">
                    {branch.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {branch.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
                    {branch.offerings.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-orange-600 dark:bg-orange-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href="#contact"
                    onClick={() => handleBranchCta(branch.inquiryTopic)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                      branch.id === 'software'
                        ? 'bg-orange-600 text-white hover:bg-orange-700 dark:bg-orange-500 dark:text-zinc-950 dark:hover:bg-orange-400'
                        : 'border border-zinc-300 bg-transparent text-[#0F1419] hover:border-orange-500/60 hover:text-orange-600 dark:border-zinc-700 dark:text-[#F4F5F7] dark:hover:border-orange-500/60 dark:hover:text-orange-400'
                    }`}
                  >
                    <span>{branch.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* How we work strip */}
        <Reveal delay={0.14} className="mt-10">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#11151B]">
            <div className="flex flex-col justify-between gap-2 border-b border-zinc-200/80 pb-5 md:flex-row md:items-end dark:border-zinc-800/80">
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#0F1419] dark:text-[#F4F5F7]">
                  {portfolioConfig.nithink.howWeWork.heading}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {portfolioConfig.nithink.howWeWork.lead}
                </p>
              </div>
            </div>

            <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {portfolioConfig.nithink.howWeWork.steps.map((item) => (
                <li key={item.step} className="space-y-1.5">
                  <p className="font-mono text-xs font-semibold text-orange-600 tabular-nums dark:text-orange-400">
                    {item.step}.
                  </p>
                  <h4 className="font-display text-base font-semibold text-[#0F1419] dark:text-[#F4F5F7]">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
