import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const go = (href) => {
    setIsOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <nav className="nav">
        <div className="nav__inner">
          <button className="nav__brand" onClick={() => go('#home')} aria-label="Pixelcraft Studio home">
            <span className="nav__mark">P</span>
            <span className="nav__word">
              Pixelcraft<span className="nav__reg">®</span>
            </span>
          </button>

          <div className="nav__links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                className="nav__link"
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.href);
                }}
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            className="nav__cta"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              go('#contact');
            }}
          >
            Start a project ↗
          </a>

          <button
            className="nav__menu"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile__nav">
              {navLinks.map((link, i) => (
                <a
                  key={link.name}
                  className="mobile__link"
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}
                >
                  <span className="mobile__index">0{i + 1}</span>
                  {link.name}
                </a>
              ))}
            </div>
            <div className="mobile__foot">
              <span>rootashfaq@gmail.com</span>
              <span>+94 778 457 655</span>
              <span>Colombo, Sri Lanka</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
