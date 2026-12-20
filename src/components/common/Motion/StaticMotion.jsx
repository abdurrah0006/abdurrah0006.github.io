/* Home content remains readable at every scroll position. */
export function RevealHeading({ as: Tag = "h2", text, className = "" }) {
  return <Tag className={className}>{text.split(/(_[^_]+_)/g).map((part, index) => part.startsWith("_") ? <span className="word-accent" key={index}>{part.slice(1, -1)}</span> : part)}</Tag>;
}
export function RiseIn({ as: Tag = "div", className = "", children }) { return <Tag className={className}>{children}</Tag>; }
export function SectionIndex({ number, label, note }) { return <div className="section-index"><span>{number ? number + ' / ' : ''}{label}</span>{note && <span className="section-index-note">{note}</span>}</div>; }
