import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import Marquee from './Marquee';
import { scrollToSection } from '../utils/scroll';

const strip = ['Design', 'Development', 'Strategy', 'Motion', 'SEO', 'Launch'];

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero__meta', { y: -16, opacity: 0, duration: 0.6 }, 0)
        .from('.hero__kicker', { y: 20, opacity: 0, duration: 0.6 }, 0.1)
        .from(
          '.hero__line-inner',
          { yPercent: 115, duration: 1.1, stagger: 0.12 },
          0.2
        )
        .from('.hero__sub', { y: 30, opacity: 0, duration: 0.7 }, 0.9)
        .from('.hero__actions', { y: 24, opacity: 0, duration: 0.6 }, 1.05)
        .from('.hero__note', { y: 30, opacity: 0, duration: 0.7 }, 1.1)
        .from('.hero__stat', { y: 20, opacity: 0, duration: 0.5, stagger: 0.08 }, 1.2);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const go = (href) => (e) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <section id="home" ref={sectionRef} className="hero">
      <div className="hero__grid" aria-hidden="true" />

      <div className="wrap">
        <div className="hero__meta mono">
          <span>Web Design + Development Studio</span>
          <span>Est. 2024</span>
          <span>Colombo, Sri Lanka</span>
          <span className="hero__avail">
            <span className="hero__dot" /> Available for work
          </span>
        </div>

        <div className="hero__head">
          <div className="hero__kicker mono">
            <span className="spin">✱</span>
            Pixelcraft® Studio — Portfolio 2026
          </div>

          <h1 className="hero__title">
            <span className="hero__line">
              <span className="hero__line-inner">We Build</span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner">
                Websites <em>that</em>
              </span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner">
                <span className="accent">Demand</span> Attention
              </span>
            </span>
          </h1>
        </div>

        <div className="hero__lower">
          <div>
            <p className="hero__sub">
              We're a design &amp; development studio crafting <strong>bold, high-performing</strong>{' '}
              websites for brands that refuse to blend in. Strategy, design and code — under one roof.
            </p>
            <div className="hero__actions">
              <a className="btn btn--solid" href="#work" onClick={go('#work')}>
                View selected work <ArrowUpRight size={15} />
              </a>
              <a className="btn" href="#contact" onClick={go('#contact')}>
                Start a project <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <aside className="hero__note">
            <span className="hero__stamp">Open 2026</span>
            <div className="hero__note-label mono">
              Studio Brief <span className="spin">✱</span>
            </div>
            <div className="hero__note-line">
              <span className="mono">Status</span>
              <span>Booking Q1</span>
            </div>
            <div className="hero__note-line">
              <span className="mono">Based in</span>
              <span>Colombo, LK</span>
            </div>
            <div className="hero__note-line">
              <span className="mono">Working</span>
              <span>Worldwide</span>
            </div>
            <div className="hero__note-line">
              <span className="mono">Focus</span>
              <span>Design + Code</span>
            </div>
          </aside>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <b>3+</b>
            <span>Projects Shipped</span>
          </div>
          <div className="hero__stat">
            <b>100%</b>
            <span>Client Satisfaction</span>
          </div>
          <div className="hero__stat">
            <b>24/7</b>
            <span>Support Available</span>
          </div>
        </div>
      </div>

      <Marquee items={strip} />
    </section>
  );
}
