import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import LaptopAnimation from './LaptopAnimation';
import { scrollToSection } from '../utils/scroll';

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text animation - word by word reveal
      gsap.from('.hero-line-1 .char', {
        y: 150,
        opacity: 0,
        rotationX: -80,
        stagger: 0.06,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.3,
      });

      gsap.from('.hero-line-2 .char', {
        y: 150,
        opacity: 0,
        rotationX: -80,
        stagger: 0.06,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.6,
      });

      gsap.from('.hero-line-3 .char', {
        y: 150,
        opacity: 0,
        rotationX: -80,
        stagger: 0.06,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.9,
      });

      // Decorative line wipe
      gsap.from('.hero-line-deco', {
        scaleX: 0,
        duration: 1.5,
        ease: 'power4.inOut',
        delay: 1.5,
      });

      // Badge pop
      gsap.from('.hero-badge', {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(1.7)',
        delay: 1.8,
      });

      // Subtitle slide
      gsap.from('.hero-sub', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 2,
      });

      // CTAs stagger
      gsap.from('.hero-cta', {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        delay: 2.2,
      });

      // Floating shapes
      gsap.to('.hero-shape-1', {
        x: 30,
        y: -20,
        rotation: 10,
        duration: 6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to('.hero-shape-2', {
        x: -20,
        y: 30,
        rotation: -15,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to('.hero-shape-3', {
        x: 20,
        y: 20,
        rotation: 20,
        duration: 7,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to('.hero-shape-4', {
        x: -30,
        y: -15,
        rotation: -10,
        duration: 5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Scroll indicator bounce
      gsap.to('.scroll-indicator', {
        y: 10,
        duration: 1.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const splitText = (text) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char" style={{ display: 'inline-block', overflow: 'hidden' }}>
        <span style={{ display: 'inline-block' }}>{char === ' ' ? '\u00A0' : char}</span>
      </span>
    ));
  };

  return (
    <section id="home" ref={sectionRef} style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: 'clamp(5rem, 14vh, 8rem) clamp(1.25rem, 4vw, 2rem) clamp(4rem, 10vh, 4rem)',
    }}>
      {/* Morphing background shapes */}
      <div className="hero-shape-1" style={{
        position: 'absolute', top: '10%', left: '5%',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(77,124,254,0.12), transparent 70%)',
        borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
        filter: 'blur(40px)',
      }} />
      <div className="hero-shape-2" style={{
        position: 'absolute', bottom: '15%', right: '10%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(255,60,120,0.1), transparent 70%)',
        borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%',
        filter: 'blur(50px)',
      }} />
      <div className="hero-shape-3" style={{
        position: 'absolute', top: '35%', right: '25%',
        width: '250px', height: '250px',
        background: 'radial-gradient(circle, rgba(151,71,255,0.08), transparent 70%)',
        borderRadius: '50% 50% 50% 50% / 60% 40% 60% 40%',
        filter: 'blur(30px)',
      }} />
      <div className="hero-shape-4" style={{
        position: 'absolute', bottom: '30%', left: '20%',
        width: '200px', height: '200px',
        background: 'radial-gradient(circle, rgba(0,232,123,0.08), transparent 70%)',
        borderRadius: '40% 60% 60% 40% / 50% 50% 50% 50%',
        filter: 'blur(25px)',
      }} />

      {/* Grid pattern overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        opacity: 0.5,
      }} />

      <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: 'clamp(2rem, 5vw, 3rem)',
          alignItems: 'center',
        }}>
          {/* Left side - Text */}
          <div>
            {/* Badge */}
            <div className="hero-badge" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1.2rem',
              background: 'rgba(77,124,254,0.08)',
              border: '1px solid rgba(77,124,254,0.2)',
              borderRadius: '100px',
              marginBottom: '2.5rem',
              fontSize: '0.8rem',
              color: 'var(--accent-blue)',
              fontWeight: 500,
              fontFamily: 'var(--font-body)',
              letterSpacing: '0.05em',
            }}>
              <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--accent-green)',
                animation: 'pulse-glow 2s ease infinite',
              }} />
              Available for new projects
            </div>

            {/* Main heading - Character split animation */}
            <div style={{ overflow: 'hidden', marginBottom: '0.5rem' }}>
              <h1 className="hero-line-1" style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: '-0.04em',
                fontVariationSettings: '"opsz" 96',
              }}>
                {splitText('We Design')}
              </h1>
            </div>

            <div style={{ overflow: 'hidden', marginBottom: '0.5rem' }}>
              <h1 className="hero-line-2" style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: '-0.04em',
                fontVariationSettings: '"opsz" 96',
              }}>
                {splitText('& Develop')}{' '}
                <span className="gradient-text-rainbow">{splitText('Websites')}</span>
              </h1>
            </div>

            <div style={{ overflow: 'hidden', marginBottom: '2rem' }}>
              <h1 className="hero-line-3" style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: '-0.04em',
                fontVariationSettings: '"opsz" 96',
              }}>
                {splitText('That')}{' '}
                <span style={{
                  WebkitTextStroke: '2px var(--text-primary)',
                  WebkitTextFillColor: 'transparent',
                }}>
                  {splitText('Convert')}
                </span>
              </h1>
            </div>

            {/* Decorative line */}
            <div className="hero-line-deco" style={{
              width: '140px',
              height: '4px',
              background: 'var(--gradient-1)',
              borderRadius: '2px',
              marginBottom: '2rem',
              transformOrigin: 'left',
            }} />

            {/* Subtitle */}
            <p className="hero-sub" style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
              color: 'var(--text-secondary)',
              maxWidth: '550px',
              lineHeight: 1.7,
              marginBottom: '3rem',
            }}>
              Pixelcraft Studio crafts bold, high-performance websites that
              <span style={{ color: 'var(--accent-pink)', fontWeight: 600 }}> stand out</span> and
              <span style={{ color: 'var(--accent-blue)', fontWeight: 600 }}> convert</span>.
              Every pixel, every animation, every interaction — designed to impress.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <motion.a
                className="hero-cta"
                href="#work"
                whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(77,124,254,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.preventDefault(); scrollToSection('#work'); }}
                style={{
                  padding: '1.1rem 2.8rem',
                  background: 'var(--gradient-1)',
                  borderRadius: '100px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: 'white',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                }}
              >
                View Our Work <ArrowDown size={18} />
              </motion.a>

              <motion.a
                className="hero-cta"
                href="#contact"
                whileHover={{ scale: 1.05, borderColor: 'var(--accent-blue)' }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}
                style={{
                  padding: '1.1rem 2.8rem',
                  background: 'transparent',
                  border: '1.5px solid rgba(255,255,255,0.15)',
                  borderRadius: '100px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'border-color 0.3s',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Get in Touch
              </motion.a>
            </div>

            {/* Credibility stats strip */}
            <div className="hero-stats" style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'clamp(1.5rem, 4vw, 3rem)',
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}>
              {[
                { value: '3+', label: 'Projects Delivered' },
                { value: '100%', label: 'Client Satisfaction' },
                { value: '24/7', label: 'Support Available' },
              ].map((stat, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.4rem, 3vw, 1.8rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    fontVariationSettings: '"opsz" 96',
                  }}>
                    {stat.value}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.02em',
                  }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Laptop Animation */}
          <div className="hero-laptop" style={{ display: 'flex', justifyContent: 'center' }}>
            <LaptopAnimation />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator" style={{
        position: 'absolute',
        bottom: '3rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        zIndex: 2,
      }}>
        <span style={{
          fontSize: '0.7rem',
          fontFamily: 'var(--font-body)',
          color: 'var(--text-muted)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>
          Scroll
        </span>
        <div style={{
          width: '1px',
          height: '40px',
          background: 'linear-gradient(to bottom, var(--accent-blue), transparent)',
        }} />
      </div>

      {/* Bottom marquee */}
      <div style={{
        position: 'absolute',
        bottom: '6rem',
        left: 0,
        right: 0,
        overflow: 'hidden',
        opacity: 0.04,
        zIndex: 1,
      }}>
        <div style={{
          display: 'flex',
          gap: '3rem',
          whiteSpace: 'nowrap',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(5rem, 12vw, 10rem)',
          fontWeight: 800,
          width: 'fit-content',
          animation: 'marqueeScroll 25s linear infinite',
        }}>
          {['DESIGN', 'DEVELOP', 'CREATE', 'INNOVATE', 'BUILD', 'LAUNCH', 'DESIGN', 'DEVELOP', 'CREATE', 'INNOVATE'].map((word, i) => (
            <span key={i}>{word}</span>
          ))}
        </div>
        <style>{`
          @keyframes marqueeScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  );
}
