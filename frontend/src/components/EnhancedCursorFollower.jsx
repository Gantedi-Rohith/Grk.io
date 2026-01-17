import React, { useEffect, useRef } from 'react';

const EnhancedCursorFollower = () => {
  const cursorRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const trailRef = useRef([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorGlow = cursorGlowRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let glowX = 0;
    let glowY = 0;

    // Trail particles
    const trails = [];
    const maxTrails = 20;

    class Trail {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 2;
        this.life = 1;
        this.decay = 0.05;
      }

      update() {
        this.life -= this.decay;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${this.life * 0.6})`;
        ctx.fill();
      }
    }

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Add trail particle
      trails.push(new Trail(mouseX, mouseY));
      if (trails.length > maxTrails) {
        trails.shift();
      }
    };

    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth cursor follow
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      if (cursor) {
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
      }
      if (cursorGlow) {
        cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px)`;
      }

      // Draw and update trails
      trails.forEach((trail, index) => {
        trail.update();
        trail.draw();
        if (trail.life <= 0) {
          trails.splice(index, 1);
        }
      });

      // Draw cursor glow on canvas
      const gradient = ctx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, 100);
      gradient.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
      gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.1)');
      gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(cursorX - 100, cursorY - 100, 200, 200);

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Canvas for trail effects */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-40"
        style={{ mixBlendMode: 'screen' }}
      />
      
      {/* Large pulsing glow effect */}
      <div
        ref={cursorGlowRef}
        className="fixed top-0 left-0 w-96 h-96 pointer-events-none z-50 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, rgba(20, 184, 166, 0.1) 30%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(40px)',
          animation: 'pulse 2s ease-in-out infinite'
        }}
      />
      
      {/* Small cursor dot with ring */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-50 hidden md:block"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className="relative">
          {/* Outer ring */}
          <div
            className="w-8 h-8 border-2 border-cyan-400 rounded-full"
            style={{ animation: 'spin 3s linear infinite' }}
          />
          {/* Inner dot */}
          <div
            className="absolute top-1/2 left-1/2 w-2 h-2 bg-cyan-400 rounded-full"
            style={{
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 20px rgba(6, 182, 212, 0.8), 0 0 40px rgba(6, 182, 212, 0.4)'
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.6;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
};

export default EnhancedCursorFollower;