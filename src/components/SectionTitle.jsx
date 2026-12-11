export default function SectionTitle({ label, title }) {
  return (
    <div className="mb-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">{label}</p>
      <h2 className="text-4xl font-extrabold sm:text-5xl">
        {title}
        <span className="text-blue-500">.</span>
      </h2>
    </div>
  )
}