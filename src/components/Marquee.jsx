export default function Marquee({ items, className = '', ink = false }) {
  const group = (
    <div className="marquee__group" aria-hidden="true">
      {items.map((item, i) => (
        <span className="marquee__item" key={i}>
          {item}
          <span className="marquee__star">✱</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${ink ? 'marquee--ink' : ''} ${className}`}>
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  );
}
