import SectionTitle from './SectionTitle'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionTitle label="Know me" title="About" />

        <div className="space-y-4 text-lg text-slate-600 dark:text-gray-400">
          <p>
            I'm a final-year Computer Science student who enjoys turning ideas into working web
            apps. I build with the MERN stack and add GenAI features on top, like the AI-based
            task prioritization in my Smart Task Manager.
          </p>
          <p>
            Right now I'm working on an AI Resume Builder. I like clean UI, solid backend logic,
            and shipping things that people can actually open and use.
          </p>
        </div>
      </div>
    </section>
  )
}