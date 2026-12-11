import { portfolioConfig } from '../config/portfolio';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#0D1015]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Education</p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F1419] sm:text-4xl dark:text-[#F4F5F7]"
          >
            Academic Background
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-zinc-200/80 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800/80 dark:border-zinc-800 dark:bg-[#11151B]">
          {portfolioConfig.education.map((edu, index) => (
            <Reveal key={edu.institution} delay={index * 0.06}>
              <div className="grid gap-4 p-6 sm:grid-cols-12 sm:items-start sm:p-7">
                <div className="sm:col-span-8">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {edu.period}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0F1419] dark:text-[#F4F5F7]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {edu.credential}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {edu.details}
                  </p>
                </div>

                <div className="sm:col-span-4 sm:text-right">
                  <p className="font-mono text-lg font-semibold text-orange-600 tabular-nums sm:text-xl dark:text-orange-400">
                    {edu.score}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
