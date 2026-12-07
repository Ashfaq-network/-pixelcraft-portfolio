import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Web Design',
    desc: 'Art-directed, user-centered interfaces that make your brand impossible to ignore.',
  },
  {
    title: 'Development',
    desc: 'Clean, performant builds with modern frameworks — fast, accessible and rock-solid.',
  },
  {
    title: 'Responsive',
    desc: 'Pixel-perfect on every screen, from pocket phones to wide desktop canvases.',
  },
  {
    title: 'Performance',
    desc: 'Optimised assets and Core Web Vitals baked in from the very first commit.',
  },
  {
    title: 'SEO',
    desc: 'Semantic structure, structured data and metadata that search engines reward.',
  },
  {
    title: 'Launch & Support',
    desc: 'From domain setup to ongoing care — deployment and maintenance handled end to end.',
  },
];

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.services .sec-head > *', {
        scrollTrigger: { trigger: '.services .sec-head', start: 'top 85%' },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.svc-row', {
        scrollTrigger: { trigger: '.svc-list', start: 'top 82%' },
        y: 50,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="section services">
      <div className="wrap">
        <header className="sec-head">
          <span className="sec-num">01</span>
          <div>
            <div className="sec-label mono">What We Do</div>
            <h2 className="sec-title">
              Services built <em>to perform</em>
            </h2>
          </div>
        </header>

        <ul className="svc-list">
          {services.map((service, i) => (
            <li className="svc-row" key={service.title}>
              <span className="svc-n">0{i + 1}</span>
              <h3 className="svc-title">{service.title}</h3>
              <p className="svc-desc">{service.desc}</p>
              <span className="svc-arrow" aria-hidden="true">
                ↗
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
