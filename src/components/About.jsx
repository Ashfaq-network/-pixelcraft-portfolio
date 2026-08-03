import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Smartphone, Search, LifeBuoy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Zap,
    title: 'Modern & Fast',
    desc: 'Built with React, GSAP and the latest tooling for buttery-smooth, high-performance sites.',
    color: 'var(--accent-blue)',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First',
    desc: 'Pixel-perfect on every screen — from foldable phones to 4K monitors.',
    color: 'var(--accent-pink)',
  },
  {
    icon: Search,
    title: 'SEO-Ready',
    desc: 'Structured, semantic code built to be found on Google from day one.',
    color: 'var(--accent-green)',
  },
  {
    icon: LifeBuoy,
    title: 'Ongoing Support',
    desc: "We're here after launch with fast, reliable help whenever you need it.",
    color: 'var(--accent-purple)',
  },
];

const techStack = [
  { name: 'React', color: '#61dafb' },
  { name: 'Vite', color: '#bd34fe' },
  { name: 'GSAP', color: '#88ce02' },
  { name: 'Framer Motion', color: '#ff3c78' },
  { name: 'Three.js', color: '#ffffff' },
  { name: 'Tailwind', color: '#38bdf8' },
  { name: 'Supabase', color: '#3ecf8e' },
  { name: 'Node.js', color: '#339933' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-label', {
        scrollTrigger: { trigger: '.about-label', start: 'top 85%' },
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.about-content', {
        scrollTrigger: { trigger: '.about-content', start: 'top 80%' },
        x: -80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.about-values', {
        scrollTrigger: { trigger: '.about-values', start: 'top 85%' },
        y: 80,
        opacity: 0,
        scale: 0.9,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.tech-pill', {
        scrollTrigger: { trigger: '.tech-pills', start: 'top 85%' },
        y: 30,
        opacity: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
      });

      gsap.from('.about-line', {
        scrollTrigger: { trigger: '.about-line', start: 'top 90%' },
        scaleX: 0,
        duration: 1.5,
        ease: 'power4.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-alt" style={{
      padding: 'clamp(5rem, 14vh, 8rem) clamp(1.25rem, 4vw, 2rem)',
      position: 'relative',
    }}>
      <div className="about-line" style={{
        width: '100%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
        marginBottom: '6rem',
        transformOrigin: 'center',
      }} />

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <span className="about-label" style={{
          fontFamily: 'var(--font-accent)',
          fontSize: '0.8rem',
          fontWeight: 600,
          color: 'var(--accent-green)',
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '4rem',
        }}>
          <span style={{
            width: '30px',
            height: '1px',
            background: 'var(--accent-green)',
            display: 'inline-block',
          }} />
          About Us
        </span>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: 'clamp(2rem, 5vw, 4rem)',
          alignItems: 'center',
        }}>
          {/* Left - Content */}
          <div className="about-content">
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginBottom: '2rem',
              fontVariationSettings: '"opsz" 96',
            }}>
              We craft digital<br />
              <span className="gradient-text">experiences</span><br />
              that <span style={{
                WebkitTextStroke: '2px var(--text-primary)',
                WebkitTextFillColor: 'transparent',
              }}>matter</span>
            </h2>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}>
              At <strong style={{ color: 'var(--text-primary)' }}>Pixelcraft Studio</strong>, we believe every website
              should be a work of art. We combine bold design thinking with cutting-edge
              technology to build sites that don't just look good — they perform.
            </p>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              marginBottom: '2.5rem',
            }}>
              From e-commerce platforms to creative portfolios, we bring ideas to life
              with pixel-perfect precision and buttery-smooth animations.
            </p>

            {/* Tech stack pills */}
            <div className="tech-pills" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {techStack.map((tech, i) => (
                <motion.span
                  key={i}
                  className="tech-pill"
                 
                  whileHover={{ scale: 1.08, borderColor: tech.color }}
                  style={{
                    padding: '0.5rem 1.2rem',
                    background: `${tech.color}08`,
                    border: `1px solid ${tech.color}20`,
                    borderRadius: '100px',
                    fontSize: '0.82rem',
                    fontWeight: 500,
                    color: tech.color,
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                  }}
                >
                  {tech.name}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Right - Why choose us */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem',
          }}>
            {values.map((value, i) => (
              <motion.div
                key={i}
                className="about-values"
                whileHover={{ x: 6 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.25rem',
                  padding: 'clamp(1.25rem, 3vw, 1.75rem)',
                  background: 'var(--bg-card)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '18px',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = value.color + '40';
                  e.currentTarget.style.boxShadow = `0 15px 40px ${value.color}12`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: `${value.color}12`,
                    border: `1px solid ${value.color}25`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <value.icon size={22} color={value.color} strokeWidth={1.5} />
                </motion.div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    marginBottom: '0.3rem',
                  }}>
                    {value.title}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.92rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}>
                    {value.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
