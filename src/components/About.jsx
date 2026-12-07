import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const facts = [
  ['Studio', 'Pixelcraft®'],
  ['Founded', '2024'],
  ['Based in', 'Colombo, LK'],
  ['Focus', 'Design + Code'],
  ['Availability', 'Open for 2026'],
];

const caps = [
  'React',
  'Vite',
  'GSAP',
  'Framer Motion',
  'Three.js',
  'Tailwind',
  'Supabase',
  'Node.js',
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.about .sec-head > *', {
        scrollTrigger: { trigger: '.about .sec-head', start: 'top 85%' },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.about-statement', {
        scrollTrigger: { trigger: '.about-statement', start: 'top 88%' },
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      });

      gsap.from('.about-body p', {
        scrollTrigger: { trigger: '.about-body', start: 'top 85%' },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
      });

      gsap.from('.fact', {
        scrollTrigger: { trigger: '.facts', start: 'top 85%' },
        x: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power3.out',
      });

      gsap.from('.cap', {
        scrollTrigger: { trigger: '.caps__list', start: 'top 90%' },
        y: 16,
        opacity: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section about">
      <div className="wrap">
        <header className="sec-head">
          <span className="sec-num">03</span>
          <div>
            <div className="sec-label mono">About the studio</div>
            <h2 className="sec-title">
              Design with <em>intent</em>
            </h2>
          </div>
        </header>

        <div className="about-grid">
          <div>
            <p className="about-statement">
              Good design isn't decoration — it's <em>strategy made visible.</em>
            </p>
            <div className="about-body">
              <p>
                <strong>Pixelcraft Studio</strong> is a small, independent practice building
                websites that look sharp and work hard. We pair editorial-grade design with
                clean, modern engineering so every site feels considered down to the pixel.
              </p>
              <p>
                From e-commerce platforms to creative portfolios, we take ideas from first
                sketch to live launch — fast, handcrafted, and built to last. No bloated
                templates, no generic clones.
              </p>
            </div>
          </div>

          <div>
            <dl className="facts">
              {facts.map(([label, value]) => (
                <div className="fact" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="caps">
              <div className="caps__title mono">Capabilities</div>
              <div className="caps__list">
                {caps.map((cap) => (
                  <span className="cap" key={cap}>
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
