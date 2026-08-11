export default function SectionHeading({ title, subtitle, align = 'center' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-start items-start'
  return (
    <div className={`mb-12 flex max-w-2xl flex-col ${alignClass}`}>
      <span className="mb-3 h-1.5 w-14 rounded-full bg-gradient-to-r from-accent-500 to-primary-600" />
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}
