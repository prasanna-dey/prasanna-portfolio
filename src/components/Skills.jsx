import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPython,
  SiC,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import { FaHtml5, FaCss3Alt, FaJava } from 'react-icons/fa'
import SectionTitle from './SectionTitle'

const skills = [
  { name: 'JavaScript', icon: SiJavascript, color: 'text-[#F7DF1E]' },
  { name: 'React', icon: SiReact, color: 'text-[#61DAFB]' },
  { name: 'Node.js', icon: SiNodedotjs, color: 'text-[#5FA04E]' },
  { name: 'Express', icon: SiExpress, color: 'text-slate-900 dark:text-white' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-[#47A248]' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'text-slate-900 dark:text-white' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-[#06B6D4]' },
  { name: 'HTML', icon: FaHtml5, color: 'text-[#E34F26]' },
  { name: 'CSS', icon: FaCss3Alt, color: 'text-[#1572B6]' },
  { name: 'Python', icon: SiPython, color: 'text-[#3776AB]' },
  { name: 'Java', icon: FaJava, color: 'text-[#ED8B00]' },
  { name: 'C', icon: SiC, color: 'text-[#A8B9CC]' },
  { name: 'Git', icon: SiGit, color: 'text-[#F05032]' },
  { name: 'GitHub', icon: SiGithub, color: 'text-slate-900 dark:text-white' },
]

function SkillItem({ skill }) {
  const Icon = skill.icon
  return (
    <div className="flex w-32 shrink-0 flex-col items-center gap-3 px-3">
      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-200 bg-white/60 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
        <Icon size={36} className={skill.color} />
      </span>
      <span className="text-sm text-slate-600 dark:text-gray-400">{skill.name}</span>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionTitle label="What I've worked with" title="Technologies" />

        <div className="marquee overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track flex w-max">
            {skills.map((s) => (
              <SkillItem key={s.name} skill={s} />
            ))}
            {/* duplicate for seamless loop */}
            {skills.map((s) => (
              <div key={`${s.name}-copy`} aria-hidden="true">
                <SkillItem skill={s} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}