import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

export default function Footer() {
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer style={{
      padding: '4rem 2rem 2rem',
      borderTop: '1px solid rgba(255,255,255,0.04)',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* CTA Banner */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          style={{
            padding: 'clamp(3rem, 8vw, 5rem) clamp(1.5rem, 4vw, 3rem)',
            background: 'linear-gradient(135deg, #4d7cfe, #ff3c78, #9747ff)',
            borderRadius: '28px',
            textAlign: 'center',
            marginBottom: '4rem',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Pattern overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            opacity: 0.5,
          }} />

          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 800,
            marginBottom: '1rem',
            color: 'white',
            letterSpacing: '-0.03em',
            position: 'relative',
            fontVariationSettings: '"opsz" 96',
          }}>
            Ready to start your project?
          </h3>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '2.5rem',
            position: 'relative',
          }}>
            Let's turn your vision into a stunning website
          </p>
          <motion.a
            href="#contact"
           
            whileHover={{ scale: 1.08, boxShadow: '0 0 60px rgba(255,255,255,0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem 2.5rem',
              background: 'white',
              color: 'var(--bg-primary)',
              borderRadius: '100px',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer',
              textDecoration: 'none',
              position: 'relative',
              fontFamily: 'var(--font-body)',
            }}
          >
            Get Started
          </motion.a>
        </motion.div>

        {/* Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1rem',
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: 'var(--gradient-1)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1rem',
              }}>
                P
              </div>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.1rem',
              }}>
                Pixelcraft
              </span>
            </div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              color: 'var(--text-muted)',
              lineHeight: 1.7,
            }}>
              Crafting bold, high-performance websites that stand out and convert.
            </p>
          </div>

          <div>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.95rem',
              marginBottom: '1rem',
              letterSpacing: '-0.01em',
            }}>
              Quick Links
            </h4>
            {['Home', 'Services', 'Work', 'About', 'Contact'].map((link, i) => (
              <a
                key={i}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(`#${link.toLowerCase()}`); }}
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.6rem',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--accent-blue)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
              >
                {link}
              </a>
            ))}
          </div>

          <div>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.95rem',
              marginBottom: '1rem',
              letterSpacing: '-0.01em',
            }}>
              Services
            </h4>
            {['Web Design', 'Development', 'Responsive', 'Performance', 'SEO'].map((service, i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.6rem',
                }}
              >
                {service}
              </span>
            ))}
          </div>

          <div>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.95rem',
              marginBottom: '1rem',
              letterSpacing: '-0.01em',
            }}>
              Contact
            </h4>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.88rem',
              color: 'var(--text-muted)',
              lineHeight: 1.8,
            }}>
              rootashfaq@gmail.com<br />
              <a href="https://wa.me/94778457655" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-green)' }}>
                WhatsApp: +94 778 457 655
              </a><br />
              Sri Lanka
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
          }}>
            Made with <Heart size={13} color="var(--accent-pink)" fill="var(--accent-pink)" /> by Pixelcraft Studio
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-primary)',
            }}
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
