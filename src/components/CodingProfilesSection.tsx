import { ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { Reveal } from './Reveal';

export function CodingProfilesSection() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
            Coding Profiles
          </p>
          <h2
            id="profiles-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F1419] sm:text-4xl dark:text-[#F4F5F7]"
          >
            Problem Solving &amp; DSA Practice
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {portfolioConfig.codingProfiles.profiles.map((profile, index) => (
            <Reveal key={profile.id} delay={index * 0.08} className="flex">
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-orange-500/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:p-7 dark:border-zinc-800 dark:bg-[#11151B] dark:hover:border-orange-500/60"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F1419] transition-colors group-hover:text-orange-600 dark:text-[#F4F5F7] dark:group-hover:text-orange-400">
                        {profile.platform}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {profile.handle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600 dark:group-hover:text-orange-400"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 font-mono text-sm font-semibold text-orange-600 tabular-nums dark:text-orange-400">
                    {profile.highlight}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {profile.summary}
                  </p>
                </div>

                <p className="mt-6 text-xs font-medium text-zinc-500 transition-colors group-hover:text-[#0F1419] dark:text-zinc-400 dark:group-hover:text-zinc-200">
                  Open {profile.platform} profile
                </p>
              </a>
            </Reveal>
          ))}
        </div>

        {/* DSA Strengths & Active Study Note */}
        <Reveal delay={0.14} className="mt-6">
          <div className="grid gap-6 rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 md:grid-cols-2 dark:border-zinc-800 dark:bg-[#11151B]">
            <div>
              <h3 className="text-sm font-semibold text-[#0F1419] dark:text-[#F4F5F7]">
                Strong Foundations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {portfolioConfig.codingProfiles.strongTopics.join(' · ')}
              </p>
            </div>
            <div className="border-t border-zinc-200/80 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6 dark:border-zinc-800/80">
              <h3 className="text-sm font-semibold text-[#0F1419] dark:text-[#F4F5F7]">
                Currently Learning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {portfolioConfig.codingProfiles.learningTopics.join(' · ')}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
