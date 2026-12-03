export default function PageHeading({ eyebrow = 'Portfolio', title, children }) {
  return (
    <header className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1 id="page-title">{title}</h1>
      {children && <p className="page-description">{children}</p>}
    </header>
  )
}
