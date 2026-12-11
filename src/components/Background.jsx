export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* stars: only in dark mode */}
      <div className="stars absolute inset-0 hidden opacity-50 dark:block" />
      <div className="stars-far absolute inset-0 hidden opacity-30 dark:block" />

      {/* soft glowing orbs */}
      <div className="absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-600/20" />
      <div className="absolute bottom-10 left-[4%] h-64 w-64 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-600/20" />
    </div>
  )
}