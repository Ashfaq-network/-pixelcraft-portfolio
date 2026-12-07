import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Jewel',
    em: 'Inara',
    subtitle: 'E-Commerce Platform',
    description:
      'A premium jewellery store with editorial product showcases, a frictionless checkout flow and a full admin dashboard — built to convert.',
    link: 'https://jewelinara.com',
    tags: ['React', 'Supabase', 'Stripe', 'E-Commerce'],
    year: '2024',
  },
  {
    title: 'Straightway',
    em: 'Couriers',
    subtitle: 'Logistics Website',
    description:
      'A modern courier platform with real-time tracking, an online booking system and a responsive experience for delivery management.',
    link: 'https://straightwaycouriers.com',
    tags: ['React', 'Logistics', 'Responsive', 'UI/UX'],
    year: '2024',
  },
  {
    title: 'Earthform',
    em: null,
    subtitle: 'Creative Web App',
    description:
      'An experimental web application with bold visual design and interactive experiences that push the boundaries of the browser.',
    link: 'https://earthform.vercel.app',
    tags: ['React', 'Vite', 'Interactive', 'Creative'],
    year: '2024',
  },
  {
    title: 'Fazal',
    em: 'Engineering',
    subtitle: 'Construction & Engineering',
    description:
      "A 27-year construction and engineering firm's new digital home — steel structures, civil works and interiors in a fast, fully responsive build.",
    link: 'https://fazal-engineering.vercel.app/',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
    year: '2026',
  },
  {
    title: 'Lanka',
    em: 'Rent',
    subtitle: 'Rental Marketplace',
    description:
      "A modern rental marketplace built around “rent anything, own nothing” — browse, compare and book with a smooth, app-like experience.",
    link: 'https://lankarent.vercel.app/',
    tags: ['React', 'Vite', 'Tailwind', 'Marketplace'],
    year: '2026',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.work .sec-head > *', {
        scrollTrigger: { trigger: '.work .sec-head', start: 'top 85%' },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.work-item', {
        scrollTrigger: { trigger: '.work-grid', start: 'top 82%' },
        y: 70,
        opacity: 0,
        stagger: 0.14,
        duration: 0.9,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="section section--alt work">
      <div className="wrap">
        <header className="sec-head">
          <span className="sec-num">02</span>
          <div>
            <div className="sec-label mono">Selected Work</div>
            <h2 className="sec-title">
              Projects that <em>perform</em>
            </h2>
          </div>
        </header>

        <div className="work-grid">
          {projects.map((project, i) => (
            <article
              className={`work-item${i === 0 ? ' work-item--wide' : ''}`}
              key={project.title}
            >
              <a
                className="work-link"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="work-head mono">
                  <span className="work-num">00{i + 1}</span>
                  <span className="work-sub">{project.subtitle}</span>
                  <span className="work-year">{project.year}</span>
                </div>
                <h3 className="work-title">
                  {project.title} {project.em && <em>{project.em}</em>}
                </h3>
                <p className="work-desc">{project.description}</p>
                <div className="work-foot">
                  <div className="work-tags">
                    {project.tags.map((tag) => (
                      <span className="work-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="work-cta">Visit site ↗</span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
