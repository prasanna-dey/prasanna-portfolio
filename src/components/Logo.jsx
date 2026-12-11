export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pd-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#pd-grad)" />
      <text
        x="24"
        y="31"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="21"
        fontWeight="800"
        letterSpacing="-1"
        fill="white"
      >
        PD
      </text>
    </svg>
  )
}