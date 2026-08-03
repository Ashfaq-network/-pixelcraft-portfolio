import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPos = window.scrollY;
      setProgress(totalHeight > 0 ? (scrollPos / totalHeight) * 100 : 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        zIndex: 9999,
        background: 'rgba(255,255,255,0.05)',
      }}>
        <motion.div
          style={{
            height: '100%',
            background: 'var(--gradient-1)',
            width: `${progress}%`,
            transformOrigin: 'left',
          }}
          transition={{ duration: 0.1 }}
        />
      </div>
      <div style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 9998,
        width: '50px',
        height: '50px',
      }}>
        <svg viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="18" cy="18" r="16"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
          />
          <circle
            cx="18" cy="18" r="16"
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="2"
            strokeDasharray={`${progress} 100`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.1s' }}
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4d7cfe" />
              <stop offset="100%" stopColor="#ff3c78" />
            </linearGradient>
          </defs>
        </svg>
        <span style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '0.6rem',
          fontWeight: 700,
          fontFamily: 'var(--font-body)',
          color: 'var(--text-secondary)',
        }}>
          {Math.round(progress)}%
        </span>
      </div>
    </>
  );
}
