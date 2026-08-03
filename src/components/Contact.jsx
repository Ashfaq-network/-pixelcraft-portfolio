import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, Phone, Globe, Link2, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-label', {
        scrollTrigger: { trigger: '.contact-label', start: 'top 85%' },
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.contact-heading', {
        scrollTrigger: { trigger: '.contact-heading', start: 'top 85%' },
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });

      gsap.from('.contact-form', {
        scrollTrigger: { trigger: '.contact-form', start: 'top 85%' },
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2,
      });

      gsap.from('.contact-info-item', {
        scrollTrigger: { trigger: '.contact-info-grid', start: 'top 85%' },
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.3,
      });

      gsap.from('.contact-line', {
        scrollTrigger: { trigger: '.contact-line', start: 'top 90%' },
        scaleX: 0,
        duration: 1.5,
        ease: 'power4.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );
    window.location.href = `mailto:rootashfaq@gmail.com?subject=${subject}&body=${body}`;
  };

  const inputStyle = (fieldName) => ({
    width: '100%',
    padding: '1rem 1.2rem',
    background: focusedField === fieldName ? 'rgba(77,124,254,0.05)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${focusedField === fieldName ? 'rgba(77,124,254,0.4)' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: '14px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.3s ease',
    cursor: 'text',
  });

  return (
    <section id="contact" ref={sectionRef} style={{
      padding: 'clamp(5rem, 14vh, 8rem) clamp(1.25rem, 4vw, 2rem)',
      position: 'relative',
    }}>
      <div className="contact-line" style={{
        width: '100%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
        marginBottom: '6rem',
        transformOrigin: 'center',
      }} />

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '4rem' }}>
          <span className="contact-label" style={{
            fontFamily: 'var(--font-accent)',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--accent-orange)',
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
              background: 'var(--accent-orange)',
              display: 'inline-block',
            }} />
            Get in Touch
          </span>

          <h2 className="contact-heading" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            fontVariationSettings: '"opsz" 96',
          }}>
            Let's build something<br />
            <span className="gradient-text">amazing together</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: 'clamp(2rem, 5vw, 3rem)',
        }}>
          {/* Form */}
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            style={{
              padding: 'clamp(1.5rem, 4vw, 3rem)',
              background: 'var(--bg-card)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            <div>
              <label style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                fontWeight: 500,
                color: 'var(--text-muted)',
                display: 'block',
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}>
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                placeholder="John Doe"
                style={inputStyle('name')}
              />
            </div>

            <div>
              <label style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                fontWeight: 500,
                color: 'var(--text-muted)',
                display: 'block',
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                placeholder="john@example.com"
                style={inputStyle('email')}
              />
            </div>

            <div>
              <label style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                fontWeight: 500,
                color: 'var(--text-muted)',
                display: 'block',
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}>
                Your Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                placeholder="Tell us about your project..."
                style={{ ...inputStyle('message'), resize: 'vertical' }}
              />
            </div>

            <motion.button
              type="submit"
             
              whileHover={{ scale: 1.02, boxShadow: '0 0 50px rgba(77,124,254,0.4)' }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '1.1rem 2rem',
                background: 'var(--gradient-1)',
                borderRadius: '14px',
                fontWeight: 600,
                fontSize: '1rem',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                cursor: 'pointer',
                border: 'none',
                fontFamily: 'var(--font-body)',
              }}
            >
              Send Message <Send size={18} />
            </motion.button>
          </motion.form>

          {/* Contact Info */}
          <div className="contact-info-grid" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem',
          }}>
            {[
              { icon: Mail, label: 'Email', value: 'rootashfaq@gmail.com', href: 'mailto:rootashfaq@gmail.com', color: 'var(--accent-blue)' },
              { icon: Phone, label: 'WhatsApp', value: '+94 778 457 655', href: 'https://wa.me/94778457655', color: 'var(--accent-green)' },
              { icon: Globe, label: 'Instagram', value: '@buildsbyash', href: 'https://instagram.com/buildsbyash', color: 'var(--accent-pink)' },
              { icon: Link2, label: 'GitHub', value: 'Ashfaq-network', href: 'https://github.com/Ashfaq-network', color: 'var(--accent-purple)' },
            ].map((item, i) => (
              <motion.a
                key={i}
                className="contact-info-item"
               
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ x: 8 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'clamp(0.75rem, 2vw, 1.5rem)',
                  padding: 'clamp(1.25rem, 3vw, 1.5rem) clamp(1.25rem, 3vw, 2rem)',
                  background: 'var(--bg-card)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '18px',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = item.color + '40';
                  e.currentTarget.style.boxShadow = `0 10px 30px ${item.color}10`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    background: `${item.color}12`,
                    border: `1px solid ${item.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <item.icon size={22} color={item.color} strokeWidth={1.5} />
                </motion.div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    marginBottom: '0.2rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1.05rem',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                  }}>
                    {item.value}
                  </div>
                </div>
                <ArrowUpRight size={18} color="var(--text-muted)" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
