// In-page links for long pages (used on /how-it-works).
export default function Subnav({ label, items }) {
  return (
    <nav className="subnav" aria-label={label}>
      <div className="wrap">
        <ul>
          {items.map(([href, text]) => (
            <li key={href}>
              <a href={href}>{text}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
