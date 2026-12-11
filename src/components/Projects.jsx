import { useState } from 'react'
import { FiGithub, FiExternalLink, FiCpu, FiFileText, FiHeart } from 'react-icons/fi'
import SectionTitle from './SectionTitle'

const projects = [
  {
    title: 'Smart Task Manager',
    image: '/projects/smart-task-manager.png',
    description:
      'A GenAI-powered task manager that prioritizes your tasks automatically, with an analytics dashboard showing completion rate and time spent per category.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'GenAI'],
    github: 'https://github.com/prasanna-dey/smart-task-manager',
    live: 'https://smart-task-manager-wine-gamma.vercel.app/',
    icon: FiCpu,
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    title: 'AI Resume Builder',
    image: '/projects/ai-resume-builder.png',
    description:
      'An AI-powered resume builder that helps you create clean, professional resumes with smart content suggestions.',
    tech: ['React', 'Node.js', 'MongoDB', 'GenAI'],
    github: '',
    live: '',
    inProgress: true,
    icon: FiFileText,
    gradient: 'from-violet-600 to-fuchsia-500',
  },
  {
    title: 'SanjeevaniGrid',
    image: '/projects/sanjeevanigrid.png',
    description:
      'Our final year project: an emergency healthcare resource system that helps people find and coordinate critical medical resources quickly.',
    tech: ['React', 'Vite', 'Node.js', 'MongoDB'],
    github: 'https://github.com/your-username/sanjeevanigrid',
    live: '',
    icon: FiHeart,
    gradient: 'from-rose-600 to-orange-500',
  },
]

function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false)
  const Icon = project.icon

  return (
    <div className="relative h-44 overflow-hidden">
      {project.image && !failed ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className={`flex h-full items-center justify-center bg-linear-to-br ${project.gradient}`}
        >
          <Icon size={44} className="text-white/90" />
        </div>
      )}

      {project.inProgress && (
        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
          In Progress
        </span>
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionTitle label="What I've built" title="Projects" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            return (
              <article
                key={p.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/60 backdrop-blur transition hover:-translate-y-1 hover:border-blue-500/40 dark:border-white/10 dark:bg-white/5"
              >
              
              <ProjectImage project={p} />

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-gray-400">
                    {p.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-xs text-blue-700 dark:text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-4 text-sm font-medium">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 transition hover:text-blue-500"
                      >
                        <FiGithub /> Code
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 transition hover:text-blue-500"
                      >
                        <FiExternalLink /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}