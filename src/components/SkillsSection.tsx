import { portfolioConfig } from '../config/portfolio';
import { Reveal } from './Reveal';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#0D1015]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Skills</p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F1419] sm:text-4xl dark:text-[#F4F5F7]"
          >
            Technical Toolkit
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Tools, languages, and foundations I actively write code with—listed plainly without
            arbitrary proficiency bars.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioConfig.skills.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.06} className="flex">
              <div className="flex w-full flex-col rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#11151B]">
                <h3 className="font-display text-base font-bold text-[#0F1419] dark:text-[#F4F5F7]">
                  {group.category}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-800 dark:border-zinc-800 dark:bg-[#161B23] dark:text-zinc-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
