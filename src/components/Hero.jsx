import { FiMail, FiArrowRight } from 'react-icons/fi'

export default function Hero() {
  return (
    <section id="home" className="flex min-h-screen items-center px-6 pt-24">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-14 md:grid-cols-2">
        {/* Left: intro text */}
        <div className="flex gap-5">
          <div className="flex flex-col items-center">
            <span className="h-3.5 w-3.5 rounded-full bg-blue-500 shadow-[0_0_14px_3px_rgba(59,130,246,0.7)]" />
            <span className="w-0.5 flex-1 bg-linear-to-b from-blue-500 to-transparent" />
          </div>

          <div className="pb-4">
            <p className="text-4xl font-semibold leading-tight text-slate-500 sm:text-5xl dark:text-gray-400">
              Hi,
              <br />
              My name is
            </p>
            <h1 className="mt-1 bg-linear-to-r from-blue-500 to-violet-500 bg-clip-text text-5xl font-extrabold text-transparent sm:text-6xl">
              Prasanna
            </h1>

            <p className="mt-5 text-lg font-medium text-slate-700 dark:text-gray-200">
              Full Stack Developer
            </p>
            <p className="mt-2 max-w-md text-slate-600 dark:text-gray-400">
              I build full-stack web apps with the MERN stack and GenAI.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="flex items-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-violet-600 px-5 py-2.5 font-medium text-white shadow-lg shadow-blue-500/25 transition hover:opacity-90"
              >
                View Projects <FiArrowRight />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 font-medium transition hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
                >
                <FiMail /> Contact Me
              </a>
            </div>
          </div>
        </div>

        {/* Right: round photo */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-linear-to-tr from-blue-500 via-violet-500 to-cyan-400 opacity-60 blur-xl" />
            <div className="relative rounded-full bg-linear-to-tr from-blue-500 via-violet-500 to-cyan-400 p-1">
              <img
                src="/profile.jpg"
                alt="Prasanna Dey"
                className="h-64 w-64 rounded-full border-4 border-white object-cover sm:h-80 sm:w-80 dark:border-black"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}