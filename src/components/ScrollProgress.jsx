import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="scroll-top-bar" style={{ width: `${progress}%` }} aria-hidden="true" />
      <div className="scroll-meter" aria-hidden="true">
        <span>{String(Math.round(progress)).padStart(2, '0')}%</span>
        <span className="scroll-meter__bar">
          <span className="scroll-meter__fill" style={{ width: `${progress}%` }} />
        </span>
      </div>
    </>
  );
}
