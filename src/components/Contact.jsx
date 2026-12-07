import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { label: 'WhatsApp', value: '+94 778 457 655', href: 'https://wa.me/94778457655' },
  { label: 'Instagram', value: '@buildsbyash', href: 'https://instagram.com/buildsbyash' },
  { label: 'GitHub', value: 'Ashfaq-network', href: 'https://github.com/Ashfaq-network' },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact .sec-head > *', {
        scrollTrigger: { trigger: '.contact .sec-head', start: 'top 85%' },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.form', {
        scrollTrigger: { trigger: '.form', start: 'top 86%' },
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      });

      gsap.from('.contact-direct > *', {
        scrollTrigger: { trigger: '.contact-direct', start: 'top 86%' },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
      });

      gsap.from('.social', {
        scrollTrigger: { trigger: '.social-list', start: 'top 88%' },
        x: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );
    window.location.href = `mailto:rootashfaq@gmail.com?subject=${subject}&body=${body}`;
  };

  const set = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  return (
    <section id="contact" ref={sectionRef} className="section section--alt contact">
      <div className="wrap">
        <header className="sec-head">
          <span className="sec-num">04</span>
          <div>
            <div className="sec-label mono">Get in touch</div>
            <h2 className="sec-title">
              Have a project? <em>Let's talk</em>
            </h2>
          </div>
        </header>

        <div className="contact-grid">
          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label className="mono" htmlFor="name">
                Your name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={set('name')}
                placeholder="Jane Doe"
              />
            </div>

            <div className="field">
              <label className="mono" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={set('email')}
                placeholder="jane@studio.com"
              />
            </div>

            <div className="field">
              <label className="mono" htmlFor="message">
                Project details
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={formData.message}
                onChange={set('message')}
                placeholder="Tell us what you're building..."
              />
            </div>

            <button type="submit" className="btn btn--solid btn--block">
              Send message ↗
            </button>
          </form>

          <div className="contact-direct">
            <div className="sec-label mono">Direct line</div>
            <a className="contact-mail" href="mailto:rootashfaq@gmail.com">
              rootashfaq@gmail.com
            </a>

            <div className="social-list">
              {socials.map((social) => (
                <a
                  key={social.label}
                  className="social"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{social.label}</span>
                  <span>{social.value} ↗</span>
                </a>
              ))}
            </div>

            <p className="contact-note">
              Prefer email? Drop a line anytime. We reply to every serious inquiry within
              one business day — usually faster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
