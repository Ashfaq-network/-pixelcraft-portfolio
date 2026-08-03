import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Jewel Inara',
    subtitle: 'E-Commerce Platform',
    description: 'A premium jewelry e-commerce store with stunning product showcases, smooth checkout flow, and full admin dashboard. Built for conversion.',
    link: 'https://jewelinara.com',
    logo: '/projects/jewel-inara.png',
    color: 'var(--accent-pink)',
    gradient: 'linear-gradient(135deg, #ff3c78, #9747ff)',
    tags: ['React', 'Supabase', 'Stripe', 'E-Commerce'],
    year: '2024',
  },
  {
    title: 'Straightway Couriers',
    subtitle: 'Logistics Website',
    description: 'A modern courier and logistics platform with real-time tracking, booking system, and responsive design for seamless delivery management.',
    link: 'https://straightwaycouriers.com',
    logo: '/projects/straightway-couriers.png',
    color: 'var(--accent-blue)',
    gradient: 'linear-gradient(135deg, #4d7cfe, #00d4ff)',
    tags: ['React', 'Logistics', 'Responsive', 'UI/UX'],
    year: '2024',
  },
  {
    title: 'Earthform',
    subtitle: 'Creative Web App',
    description: 'An innovative web application with bold visual design and interactive experiences. Pushing the boundaries of web creativity.',
    link: 'https://earthform.vercel.app',
    logo: '/projects/earthform.png',
    color: 'var(--accent-green)',
    gradient: 'linear-gradient(135deg, #00e87b, #00d4ff)',
    tags: ['React', 'Vite', 'Interactive', 'Creative'],
    year: '2024',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.projects-label', {
        scrollTrigger: { trigger: '.projects-label', start: 'top 85%' },
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.projects-heading', {
        scrollTrigger: { trigger: '.projects-heading', start: 'top 85%' },
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });

      document.querySelectorAll('.project-item').forEach((item, i) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
          },
          y: 120,
          opacity: 0,
          scale: 0.95,
          duration: 1,
          ease: 'power3.out',
          delay: i * 0.15,
        });
      });

      gsap.from('.projects-line', {
        scrollTrigger: { trigger: '.projects-line', start: 'top 90%' },
        scaleX: 0,
        duration: 1.5,
        ease: 'power4.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} style={{
      padding: 'clamp(5rem, 14vh, 8rem) clamp(1.25rem, 4vw, 2rem)',
      position: 'relative',
    }}>
      <div className="projects-line" style={{
        width: '100%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
        marginBottom: '6rem',
        transformOrigin: 'center',
      }} />

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '4rem' }}>
          <span className="projects-label" style={{
            fontFamily: 'var(--font-accent)',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--accent-pink)',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.5rem',
          }}>
            <span style={{
              width: '30px',
              height: '1px',
              background: 'var(--accent-pink)',
              display: 'inline-block',
            }} />
            Our Work
          </span>

          <h2 className="projects-heading" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            fontVariationSettings: '"opsz" 96',
          }}>
            Featured<br />
            <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="project-item"
             
              whileHover={{ scale: 1.005 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '24px',
                overflow: 'hidden',
                cursor: 'pointer',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = project.color + '30';
                e.currentTarget.style.boxShadow = `0 30px 80px ${project.color}10`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', padding: 'clamp(1.5rem, 4vw, 3.5rem)', textDecoration: 'none' }}
              >
                {/* Top row: logo + subtitle | year */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img
                      src={project.logo}
                      alt={`${project.title} logo`}
                      style={{
                        width: '44px',
                        height: '44px',
                        objectFit: 'contain',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        padding: '4px',
                      }}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                    <span style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                    }}>
                      {project.subtitle}
                    </span>
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                  }}>
                    {project.year}
                  </span>
                </div>

                {/* Title */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 'clamp(1rem, 3vw, 2rem)',
                  flexWrap: 'wrap',
                  marginBottom: '1.5rem',
                }}>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    fontVariationSettings: '"opsz" 96',
                  }}>
                    {project.title}
                  </h3>

                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 15 }}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: project.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <ArrowUpRight size={24} color="white" strokeWidth={2} />
                  </motion.div>
                </div>

                {/* Description */}
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.05rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.7,
                  maxWidth: '600px',
                  marginBottom: '1.5rem',
                }}>
                  {project.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.tags.map((tag, j) => (
                    <span key={j} style={{
                      padding: '0.4rem 1rem',
                      background: `${project.color}10`,
                      border: `1px solid ${project.color}25`,
                      borderRadius: '100px',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      color: project.color,
                      fontFamily: 'var(--font-body)',
                      letterSpacing: '0.02em',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </a>

              {/* Bottom gradient bar on hover */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: project.gradient,
                opacity: 0,
                transition: 'opacity 0.3s',
              }} className="project-hover-bar" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
