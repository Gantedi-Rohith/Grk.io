import React, { useEffect, useRef } from 'react';

const EnhancedCursorFollower = () => {
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const cursorDot = cursorDotRef.current;
    const cursorOutline = cursorOutlineRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let outlineX = 0;
    let outlineY = 0;

    // Trail particles
    const trails = [];
    const maxTrails = 15;

    class Trail {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 4 + 2;
        this.life = 1;
        this.decay = 0.03;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
      }

      update() {
        this.life -= this.decay;
        this.x += this.vx;
        this.y += this.vy;
      }

      draw() {
        // Safety check for valid values
        if (!isFinite(this.x) || !isFinite(this.y) || !isFinite(this.size) || !isFinite(this.life) || this.life <= 0) {
          return;
        }
        
        const radius = Math.max(0, this.size * this.life);
        if (radius <= 0) return;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${this.life * 0.7})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(6, 182, 212, 0.8)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Add trail particle occasionally
      if (Math.random() > 0.7) {
        trails.push(new Trail(mouseX, mouseY));
        if (trails.length > maxTrails) {
          trails.shift();
        }
      }
    };

    const animate = () => {
      // Safety check for canvas
      if (!canvas || canvas.width === 0 || canvas.height === 0) {
        requestAnimationFrame(animate);
        return;
      }
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth cursor follow
      dotX += (mouseX - dotX) * 0.2;
      dotY += (mouseY - dotY) * 0.2;
      outlineX += (mouseX - outlineX) * 0.1;
      outlineY += (mouseY - outlineY) * 0.1;

      if (cursorDot) {
        cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;
      }
      if (cursorOutline) {
        cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
      }

      // Draw and update trails
      trails.forEach((trail, index) => {
        trail.update();
        trail.draw();
        if (trail.life <= 0) {
          trails.splice(index, 1);
        }
      });

      // Draw cursor glow on canvas with safety check
      if (isFinite(dotX) && isFinite(dotY)) {
        const gradient = ctx.createRadialGradient(dotX, dotY, 0, dotX, dotY, 80);
        gradient.addColorStop(0, 'rgba(6, 182, 212, 0.4)');
        gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.2)');
        gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(dotX - 80, dotY - 80, 160, 160);
      }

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
        ref={cursorOutlineRef}
        className="fixed top-0 left-0 w-96 h-96 pointer-events-none z-50 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(20, 184, 166, 0.08) 30%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(30px)',
          animation: 'pulse 2.5s ease-in-out infinite'
        }}
      />
      
      {/* Small cursor dot with ring */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 pointer-events-none z-50 hidden md:block"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className="relative">
          {/* Outer ring */}
          <div
            className="w-6 h-6 border border-cyan-400 rounded-full opacity-80"
            style={{ animation: 'spin 4s linear infinite' }}
          />
          {/* Inner dot */}
          <div
            className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full"
            style={{
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 15px rgba(6, 182, 212, 0.9), 0 0 30px rgba(6, 182, 212, 0.5)'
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