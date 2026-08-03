import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function LaptopAnimation() {
  const laptopRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // One-time entrance: laptop slides in, screen turns on (never loops)
      const entrance = gsap.timeline();
      entrance.from('.laptop-body', {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
      entrance.from('.laptop-screen-glow', {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
      }, '-=0.3');

      // Looping animation: only the screen content rebuilds
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

      // Code lines type in
      tl.from('.code-line', {
        opacity: 0,
        x: -10,
        stagger: 0.15,
        duration: 0.3,
        ease: 'power1.out',
      });

      // Website elements appear on laptop screen
      tl.from('.site-nav', {
        opacity: 0,
        y: -10,
        duration: 0.4,
        ease: 'power2.out',
      });

      tl.from('.site-hero-block', {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        ease: 'back.out(1.7)',
      });

      tl.from('.site-text-lines span', {
        scaleX: 0,
        opacity: 0,
        stagger: 0.1,
        duration: 0.3,
        ease: 'power2.out',
        transformOrigin: 'left',
      });

      tl.from('.site-card', {
        opacity: 0,
        y: 20,
        scale: 0.9,
        stagger: 0.15,
        duration: 0.5,
        ease: 'back.out(1.4)',
      });

      tl.from('.site-btn', {
        opacity: 0,
        scale: 0,
        duration: 0.4,
        ease: 'back.out(2)',
      });

      // Cursor blink
      tl.to('.cursor-blink', {
        opacity: 0,
        duration: 0.4,
        yoyo: true,
        repeat: 5,
      });

      // Hold the final state
      tl.to({}, { duration: 2 });

      // Everything fades out for the loop
      tl.to('.laptop-screen-content > *', {
        opacity: 0,
        stagger: 0.02,
        duration: 0.3,
      });

      tl.to('.code-line', {
        opacity: 0,
        stagger: 0.02,
        duration: 0.2,
      });

      // Floating particles
      gsap.to('.particle', {
        y: -30,
        x: 'random(-15, 15)',
        opacity: 'random(0.2, 0.6)',
        duration: 'random(2, 4)',
        stagger: { each: 0.3, from: 'random' },
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, laptopRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={laptopRef} style={{
      position: 'relative',
      width: '100%',
      maxWidth: '600px',
      margin: '0 auto',
    }}>
      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <div key={i} className="particle" style={{
          position: 'absolute',
          width: `${4 + Math.random() * 4}px`,
          height: `${4 + Math.random() * 4}px`,
          borderRadius: '50%',
          background: ['var(--accent-blue)', 'var(--accent-pink)', 'var(--accent-green)', 'var(--accent-purple)'][i % 4],
          opacity: 0.3,
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          filter: 'blur(1px)',
          zIndex: 0,
        }} />
      ))}

      {/* Laptop */}
      <div className="laptop-body" style={{ position: 'relative', zIndex: 1 }}>
        {/* Screen glow */}
        <div className="laptop-screen-glow" style={{
          position: 'absolute',
          top: '-20px',
          left: '10%',
          right: '10%',
          height: '70%',
          background: 'radial-gradient(ellipse, rgba(77,124,254,0.15), transparent 70%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }} />

        {/* Laptop Screen */}
        <div style={{
          background: '#1a1a2e',
          borderRadius: '12px 12px 0 0',
          border: '2px solid #333',
          borderBottom: 'none',
          overflow: 'hidden',
          aspectRatio: '16/10',
          position: 'relative',
        }}>
          {/* Screen bezel */}
          <div style={{
            height: '24px',
            background: '#111',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
          }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ff5f57' }} />
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#28ca42' }} />
          </div>

          {/* Screen content area */}
          <div style={{
            display: 'flex',
            height: 'calc(100% - 24px)',
          }}>
            {/* Code editor side */}
            <div style={{
              width: '35%',
              background: '#0d1117',
              padding: '8px',
              fontFamily: 'monospace',
              fontSize: '0.45rem',
              lineHeight: 1.6,
              borderRight: '1px solid #21262d',
              overflow: 'hidden',
            }}>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>01</span> {' '}
                <span style={{ color: '#ff7b72' }}>import</span> {' '}
                <span style={{ color: '#a5d6ff' }}>React</span> {' '}
                <span style={{ color: '#ff7b72' }}>from</span> {' '}
                <span style={{ color: '#a5d6ff' }}>'react'</span>;
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>02</span> {' '}
                <span style={{ color: '#ff7b72' }}>const</span> {' '}
                <span style={{ color: '#d2a8ff' }}>App</span> = () =&gt; {'{'}
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>03</span> {' '}
                <span style={{ color: '#ff7b72' }}>return</span> (
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>04</span> {'  '}
                <span style={{ color: '#7ee787' }}>&lt;</span>
                <span style={{ color: '#7ee787' }}>div</span>
                <span style={{ color: '#7ee787' }}>&gt;</span>
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>05</span> {'    '}
                <span style={{ color: '#7ee787' }}>&lt;</span>
                <span style={{ color: '#7ee787' }}>Hero</span>
                <span style={{ color: '#7ee787' }}> /&gt;</span>
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>06</span> {'    '}
                <span style={{ color: '#7ee787' }}>&lt;</span>
                <span style={{ color: '#7ee787' }}>Features</span>
                <span style={{ color: '#7ee787' }}> /&gt;</span>
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>07</span> {'    '}
                <span style={{ color: '#7ee787' }}>&lt;</span>
                <span style={{ color: '#7ee787' }}>Pricing</span>
                <span style={{ color: '#7ee787' }}> /&gt;</span>
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>08</span> {'  '}
                <span style={{ color: '#7ee787' }}>&lt;/</span>
                <span style={{ color: '#7ee787' }}>div</span>
                <span style={{ color: '#7ee787' }}>&gt;</span>
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>09</span> );
              </div>
              <div className="code-line" style={{ color: '#7ee787' }}>
                <span style={{ color: '#8b949e' }}>10</span> {'}'};
              </div>
              <div className="code-line" style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ color: '#8b949e' }}>11</span> {' '}
                <span className="cursor-blink" style={{
                  display: 'inline-block',
                  width: '2px',
                  height: '10px',
                  background: 'var(--accent-blue)',
                  marginLeft: '2px',
                }} />
              </div>
            </div>

            {/* Website preview side */}
            <div className="laptop-screen-content" style={{
              flex: 1,
              background: '#fff',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Mini website nav */}
              <div className="site-nav" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '6px 10px',
                background: '#fafafa',
                borderBottom: '1px solid #eee',
              }}>
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '5px',
                  background: 'linear-gradient(135deg, #4d7cfe, #ff3c78)',
                }} />
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['#ddd', '#ddd', '#ddd'].map((c, i) => (
                    <div key={i} style={{ width: '24px', height: '4px', borderRadius: '2px', background: c }} />
                  ))}
                </div>
                <div style={{
                  width: '28px',
                  height: '14px',
                  borderRadius: '7px',
                  background: 'var(--gradient-1)',
                }} />
              </div>

              {/* Hero block */}
              <div className="site-hero-block" style={{
                padding: '12px 10px 8px',
                textAlign: 'center',
              }}>
                {/* Title lines */}
                <div className="site-text-lines" style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '3px',
                  marginBottom: '8px',
                }}>
                  <span style={{
                    width: '80%',
                    height: '6px',
                    borderRadius: '3px',
                    background: '#1a1a2e',
                    display: 'block',
                  }} />
                  <span style={{
                    width: '60%',
                    height: '6px',
                    borderRadius: '3px',
                    background: '#1a1a2e',
                    display: 'block',
                  }} />
                </div>

                {/* Subtitle */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '3px', marginBottom: '8px' }}>
                  <span style={{ width: '40px', height: '3px', borderRadius: '2px', background: '#ccc' }} />
                  <span style={{ width: '30px', height: '3px', borderRadius: '2px', background: '#ccc' }} />
                </div>

                {/* CTA button */}
                <div className="site-btn" style={{
                  width: '50px',
                  height: '14px',
                  borderRadius: '7px',
                  background: 'var(--gradient-1)',
                  margin: '0 auto 10px',
                }} />

                {/* Cards */}
                <div style={{
                  display: 'flex',
                  gap: '6px',
                  padding: '0 8px',
                }}>
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="site-card" style={{
                      flex: 1,
                      background: '#f8f9fa',
                      borderRadius: '6px',
                      padding: '6px',
                      border: '1px solid #eee',
                    }}>
                      <div style={{
                        width: '100%',
                        height: '20px',
                        borderRadius: '4px',
                        background: ['#4d7cfe20', '#ff3c7820', '#00e87b20'][i - 1],
                        marginBottom: '4px',
                      }} />
                      <div style={{ width: '70%', height: '3px', borderRadius: '2px', background: '#ddd', marginBottom: '2px' }} />
                      <div style={{ width: '50%', height: '3px', borderRadius: '2px', background: '#eee' }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Laptop base */}
        <div style={{
          height: '12px',
          background: 'linear-gradient(to bottom, #444, #333)',
          borderRadius: '0 0 4px 4px',
          border: '2px solid #333',
          borderTop: '1px solid #555',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '60px',
            height: '4px',
            borderRadius: '2px',
            background: '#555',
          }} />
        </div>

        {/* Laptop stand */}
        <div style={{
          width: '70%',
          height: '6px',
          margin: '0 auto',
          background: 'linear-gradient(to bottom, #333, #222)',
          borderRadius: '0 0 6px 6px',
        }} />
      </div>
    </div>
  );
}
