import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, Code2, Smartphone, Zap, Globe, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Palette,
    title: 'Web Design',
    desc: 'Stunning, user-centered designs that capture your brand essence and leave a lasting impression.',
    color: 'var(--accent-pink)',
    gradient: 'linear-gradient(135deg, rgba(255,60,120,0.12), rgba(151,71,255,0.04))',
    number: '01',
  },
  {
    icon: Code2,
    title: 'Development',
    desc: 'Clean, performant code built with modern frameworks. Fast loading, smooth interactions guaranteed.',
    color: 'var(--accent-blue)',
    gradient: 'linear-gradient(135deg, rgba(77,124,254,0.12), rgba(0,212,255,0.04))',
    number: '02',
  },
  {
    icon: Smartphone,
    title: 'Responsive',
    desc: 'Pixel-perfect on every device. Mobile-first approach ensures flawless experience everywhere.',
    color: 'var(--accent-green)',
    gradient: 'linear-gradient(135deg, rgba(0,232,123,0.12), rgba(0,212,255,0.04))',
    number: '03',
  },
  {
    icon: Zap,
    title: 'Performance',
    desc: 'Lightning-fast load times. Optimized assets, lazy loading, and Core Web Vitals excellence.',
    color: 'var(--accent-orange)',
    gradient: 'linear-gradient(135deg, rgba(255,107,43,0.12), rgba(255,225,53,0.04))',
    number: '04',
  },
  {
    icon: Globe,
    title: 'SEO',
    desc: 'Built-in search optimization. Structured data, meta tags, and semantic HTML from day one.',
    color: 'var(--accent-purple)',
    gradient: 'linear-gradient(135deg, rgba(151,71,255,0.12), rgba(255,60,120,0.04))',
    number: '05',
  },
  {
    icon: Rocket,
    title: 'Launch & Support',
    desc: 'End-to-end deployment. From domain setup to ongoing maintenance, we\'ve got you covered.',
    color: 'var(--accent-cyan)',
    gradient: 'linear-gradient(135deg, rgba(0,212,255,0.12), rgba(77,124,254,0.04))',
    number: '06',
  },
];

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section label slide in
      gsap.from('.services-label', {
        scrollTrigger: { trigger: '.services-label', start: 'top 85%' },
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Heading reveal
      gsap.from('.services-heading', {
        scrollTrigger: { trigger: '.services-heading', start: 'top 85%' },
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });

      // Cards stagger with 3D flip
      gsap.from('.service-card', {
        scrollTrigger: { trigger: '.service-grid', start: 'top 80%' },
        y: 100,
        opacity: 0,
        rotateX: 15,
        stagger: { each: 0.12, from: 'start' },
        duration: 0.9,
        ease: 'power3.out',
      });

      // Horizontal line wipe
      gsap.from('.services-line', {
        scrollTrigger: { trigger: '.services-line', start: 'top 90%' },
        scaleX: 0,
        duration: 1.5,
        ease: 'power4.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="section-alt" style={{
      padding: 'clamp(5rem, 14vh, 8rem) clamp(1.25rem, 4vw, 2rem)',
      position: 'relative',
    }}>
      {/* Section divider line */}
      <div className="services-line" style={{
        width: '100%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
        marginBottom: '6rem',
        transformOrigin: 'center',
      }} />

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '4rem' }}>
          <span className="services-label" style={{
            fontFamily: 'var(--font-accent)',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--accent-blue)',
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
              background: 'var(--accent-blue)',
              display: 'inline-block',
            }} />
            What We Do
          </span>

          <h2 className="services-heading" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            fontVariationSettings: '"opsz" 96',
          }}>
            Services that drive<br />
            <span className="gradient-text">real results</span>
          </h2>
        </div>

        <div className="service-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: 'clamp(1rem, 3vw, 1.5rem)',
        }}>
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="service-card"
             
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              style={{
                padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                background: service.gradient,
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '20px',
                cursor: 'pointer',
                transition: 'border-color 0.3s, box-shadow 0.3s',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = service.color + '40';
                e.currentTarget.style.boxShadow = `0 20px 60px ${service.color}15`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Number */}
              <span style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                fontFamily: 'var(--font-display)',
                fontSize: '3rem',
                fontWeight: 800,
                color: 'rgba(255,255,255,0.03)',
                lineHeight: 1,
                fontVariationSettings: '"opsz" 96',
              }}>
                {service.number}
              </span>

              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: `${service.color}15`,
                  border: `1px solid ${service.color}25`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                }}
              >
                <service.icon size={24} color={service.color} strokeWidth={1.5} />
              </motion.div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                marginBottom: '0.75rem',
                letterSpacing: '-0.02em',
              }}>
                {service.title}
              </h3>

              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}>
                {service.desc}
              </p>

              {/* Hover arrow */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
                style={{
                  marginTop: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: service.color,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-body)',
                  opacity: 0,
                }}
              >
                Learn more →
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
