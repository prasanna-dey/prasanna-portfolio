import { useState } from 'react'
import { FiAward, FiBookOpen, FiBook } from 'react-icons/fi'
import SectionTitle from './SectionTitle'

const education = [
  {
    title: 'B.Tech in Computer Science & Engineering',
    school: 'B.P. Poddar Institute of Management and Technology',
    points: [
      'CGPA: 8.7',
      'Developing expertise in programming languages: C, Java, Python, JavaScript',
      'Learning frameworks & libraries including React, Node.js, Next.js, and Tailwind CSS',
    ],
    logo: '/logos/bppimt.png',
    icon: FiBookOpen,
  },
  {
    title: 'Smart India Hackathon 2025 – Team Leader',
    school: 'B.P. Poddar Institute of Management and Technology',
    points: [
      'Led our team in Smart India Hackathon 2025',
      'Cleared the college internal hackathon',
    ],
    logo: '/logos/sih.png',
    icon: FiAward,
  },
  {
    title: 'Higher Secondary (H.S)',
    school: "Ramakrishna Mission Boys' Home High School (H.S), Rahara",
    points: ['Scored 93.6%'],
    logo: '/logos/rahara.png',
    icon: FiBook,
  },
  {
    title: 'Madhyamik',
    school: 'Kamarpukur Ramakrishna Mission Multipurpose School',
    points: ['Scored 93.7%'],
    logo: '/logos/kamarpukur.png',
    icon: FiBook,
  },
]

function Node({ logo, icon: Icon }) {
  const [failed, setFailed] = useState(false)

  return (
    <span className="absolute left-6 top-5 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center overflow-hidden rounded-full border-2 border-blue-500 bg-white text-blue-500 shadow-[0_0_14px_rgba(59,130,246,0.5)] md:left-1/2 dark:bg-slate-900">
      {logo && !failed ? (
        <img
          src={logo}
          alt=""
          onError={() => setFailed(true)}
          className="h-full w-full bg-white object-contain p-1"
        />
      ) : (
        <Icon size={20} />
      )}
    </span>
  )
}

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionTitle label="My journey" title="Education" />

        <ol className="relative">
          {/* center line */}
          <span className="absolute left-6 top-0 h-full w-0.5 -translate-x-1/2 bg-linear-to-b from-blue-500/60 to-transparent md:left-1/2" />

          {education.map((item, i) => (
            <li key={item.title} className="relative mb-12 pl-20 last:mb-0 md:pl-0">
              <Node logo={item.logo} icon={item.icon} />

              <div
                className={`rounded-2xl border border-slate-200 bg-white/60 p-5 backdrop-blur dark:border-white/10 dark:bg-white/5 md:w-[calc(50%-3rem)] ${
                  i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                }`}
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-blue-500">{item.school}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-gray-400">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}