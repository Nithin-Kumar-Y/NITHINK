import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { portfolioConfig, type ContactTopic, type ProjectCaseStudy } from '../config/portfolio';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectContactTopic: (topic: ContactTopic) => void;
}

function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 dark:border-zinc-800 dark:bg-[#11151B]">
      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.role}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F1419] dark:text-[#F4F5F7]">
          {project.title}
        </h3>

        <dl className="mt-5 space-y-4 text-sm leading-relaxed">
          <div>
            <dt className="font-semibold text-[#0F1419] dark:text-[#F4F5F7]">Problem</dt>
            <dd className="mt-1 text-zinc-600 dark:text-zinc-300">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#0F1419] dark:text-[#F4F5F7]">Approach</dt>
            <dd className="mt-1 text-zinc-600 dark:text-zinc-300">{project.approach}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#0F1419] dark:text-[#F4F5F7]">Result</dt>
            <dd className="mt-1 text-zinc-600 dark:text-zinc-300">{project.result}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">Tech stack: </span>
          {project.techStack.join(' · ')}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-orange-600 transition-colors hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-[#0F1419] dark:text-zinc-300 dark:hover:text-white"
            >
              <span>Source Code</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.links.caseStudy && (
            <a
              href={project.links.caseStudy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-[#0F1419] dark:text-zinc-300 dark:hover:text-white"
            >
              <span>Write-up</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ onSelectContactTopic }: ProjectsSectionProps) {
  const projects = portfolioConfig.projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Projects</p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#0F1419] sm:text-4xl dark:text-[#F4F5F7]"
            >
              Selected Case Studies
            </h2>
            <a
              href={portfolioConfig.person.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors hover:text-orange-600 dark:text-zinc-400 dark:hover:text-orange-400"
            >
              <span>Browse GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {projects.length > 0 ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.08} className="mt-10">
            <div className="rounded-xl border border-zinc-200 bg-white p-8 sm:p-10 dark:border-zinc-800 dark:bg-[#11151B]">
              <div className="max-w-2xl">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-orange-600 dark:border-zinc-800 dark:bg-[#090B0E] dark:text-orange-400">
                  <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0F1419] dark:text-[#F4F5F7]">
                  Case studies are currently being documented
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Rather than publishing rushed summaries, each project is written up with its
                  problem statement, architecture decisions, tech stack, and concrete outcome before
                  appearing here. You can explore ongoing repositories on GitHub or reach out to
                  discuss an upcoming build.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={portfolioConfig.person.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-[#0F1419] transition-colors hover:border-orange-500/60 hover:text-orange-600 dark:border-zinc-700 dark:text-[#F4F5F7] dark:hover:border-orange-500/60 dark:hover:text-orange-400"
                  >
                    <span>View GitHub Repositories</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    onClick={() => onSelectContactTopic('NITHINK SOFTWARE')}
                    className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-orange-600 transition-colors hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
                  >
                    <span>Discuss a project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
