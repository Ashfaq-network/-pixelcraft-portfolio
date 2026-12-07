import { scrollToSection } from '../utils/scroll';

const columns = [
  {
    title: 'Sitemap',
    links: [
      ['Home', '#home'],
      ['Services', '#services'],
      ['Work', '#work'],
      ['About', '#about'],
      ['Contact', '#contact'],
    ],
  },
  {
    title: 'Services',
    links: [
      ['Web Design', '#services'],
      ['Development', '#services'],
      ['Responsive', '#services'],
      ['Performance', '#services'],
      ['SEO', '#services'],
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      ['Instagram', 'https://instagram.com/buildsbyash'],
      ['GitHub', 'https://github.com/Ashfaq-network'],
      ['WhatsApp', 'https://wa.me/94778457655'],
      ['Email', 'mailto:rootashfaq@gmail.com'],
    ],
  },
];

export default function Footer() {
  const scrollToTop = () => {
    if (window.lenis) window.lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__wordmark">
        <div className="marquee__track">
          {[0, 1].map((g) => (
            <div className="marquee__group" key={g} aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span className="marquee__item" key={i}>
                  Pixelcraft
                  <span className="marquee__star">✱</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">
              <span className="footer__mark">P</span>
              <span className="footer__word">Pixelcraft®</span>
            </div>
            <p className="footer__blurb">
              An independent design &amp; development studio crafting bold, high-performing
              websites that stand out and convert.
            </p>
          </div>

          {columns.map((col) => (
            <div className="footer__col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map(([label, href]) =>
                href.startsWith('#') ? (
                  <a
                    key={label}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(href);
                    }}
                  >
                    {label}
                  </a>
                ) : (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {label}
                  </a>
                )
              )}
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© 2026 Pixelcraft Studio — All rights reserved</span>
          <span>Made in Colombo, Sri Lanka</span>
          <button className="footer__top" onClick={scrollToTop}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
