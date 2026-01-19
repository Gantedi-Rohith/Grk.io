import React, { useEffect, useRef, useState } from 'react';

const Avatar3D = () => {
  const avatarRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const headRef = useRef(null);
  const animationFrameRef = useRef(null);
  
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });
  const targetEyePos = useRef({ x: 0, y: 0 });
  const currentEyePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let lastTime = 0;
    
    const handleMouseMove = (e) => {
      const rect = avatarRef.current?.getBoundingClientRect();
      if (!rect) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate angles with limits for natural movement
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      
      // Head rotation (limited to ±15 degrees)
      const maxRotation = 15;
      const rotateY = Math.max(-maxRotation, Math.min(maxRotation, (deltaX / (rect.width / 2)) * maxRotation));
      const rotateX = Math.max(-maxRotation, Math.min(maxRotation, (deltaY / (rect.height / 2)) * -maxRotation));
      
      targetRotation.current = { x: rotateX, y: rotateY };
      
      // Eye position (limited movement within eye socket)
      const maxEyeMovement = 8;
      const eyeX = Math.max(-maxEyeMovement, Math.min(maxEyeMovement, (deltaX / rect.width) * maxEyeMovement * 2));
      const eyeY = Math.max(-maxEyeMovement, Math.min(maxEyeMovement, (deltaY / rect.height) * maxEyeMovement * 2));
      
      targetEyePos.current = { x: eyeX, y: eyeY };
    };

    const smoothAnimate = (currentTime) => {
      // Throttle to 60fps
      if (currentTime - lastTime < 16) {
        animationFrameRef.current = requestAnimationFrame(smoothAnimate);
        return;
      }
      lastTime = currentTime;

      // Smooth interpolation for head rotation
      const lerpFactor = 0.1;
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * lerpFactor;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * lerpFactor;
      
      // Smooth interpolation for eye position
      currentEyePos.current.x += (targetEyePos.current.x - currentEyePos.current.x) * lerpFactor;
      currentEyePos.current.y += (targetEyePos.current.y - currentEyePos.current.y) * lerpFactor;

      setRotation({
        x: currentRotation.current.x,
        y: currentRotation.current.y
      });
      
      setEyePosition({
        x: currentEyePos.current.x,
        y: currentEyePos.current.y
      });

      animationFrameRef.current = requestAnimationFrame(smoothAnimate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationFrameRef.current = requestAnimationFrame(smoothAnimate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="avatar-container" style={{ perspective: '2000px' }}>
      <div
        ref={avatarRef}
        className="avatar-3d"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
      >
        {/* Head - Enhanced with Face Structure */}
        <div 
          ref={headRef}
          className="avatar-head"
        >
          {/* Face plate */}
          <div className="face-plate">
            <div className="face-contour-left"></div>
            <div className="face-contour-right"></div>
            
            {/* Eye sockets */}
            <div className="eye-socket eye-socket-left">
              <div 
                ref={leftEyeRef}
                className="eye eye-left"
                style={{
                  transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)`
                }}
              >
                <div className="eye-pupil"></div>
                <div className="eye-glow"></div>
              </div>
            </div>
            
            <div className="eye-socket eye-socket-right">
              <div 
                ref={rightEyeRef}
                className="eye eye-right"
                style={{
                  transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)`
                }}
              >
                <div className="eye-pupil"></div>
                <div className="eye-glow"></div>
              </div>
            </div>

            {/* Visor strip below eyes */}
            <div className="visor-strip"></div>
            <div className="visor-glow-effect"></div>
          </div>
          
          <div className="head-shine"></div>
          <div className="head-reflection"></div>
        </div>

        {/* Neck Joint */}
        <div className="avatar-neck">
          <div className="neck-joint-ring"></div>
        </div>

        {/* Torso */}
        <div className="avatar-torso">
          <div className="torso-panel-left"></div>
          <div className="torso-panel-right"></div>
          <div className="avatar-chest-plate">
            <div className="chest-lines"></div>
          </div>
          <div className="avatar-core-light">
            <div className="core-inner"></div>
          </div>
        </div>

        {/* Left Shoulder */}
        <div className="avatar-shoulder avatar-shoulder-left">
          <div className="shoulder-cap"></div>
          <div className="avatar-joint">
            <div className="joint-ring"></div>
          </div>
        </div>

        {/* Right Shoulder */}
        <div className="avatar-shoulder avatar-shoulder-right">
          <div className="shoulder-cap"></div>
          <div className="avatar-joint">
            <div className="joint-ring"></div>
          </div>
        </div>

        {/* Left Arm */}
        <div className="avatar-arm avatar-arm-left">
          <div className="arm-segment-upper"></div>
          <div className="avatar-elbow-joint">
            <div className="joint-glow"></div>
          </div>
          <div className="arm-segment-lower"></div>
        </div>

        {/* Right Arm */}
        <div className="avatar-arm avatar-arm-right">
          <div className="arm-segment-upper"></div>
          <div className="avatar-elbow-joint">
            <div className="joint-glow"></div>
          </div>
          <div className="arm-segment-lower"></div>
        </div>

        {/* Hip Section */}
        <div className="avatar-hips">
          <div className="hip-plate"></div>
        </div>

        {/* Legs Container */}
        <div className="avatar-legs">
          {/* Left Leg */}
          <div className="avatar-leg avatar-leg-left">
            <div className="leg-segment-upper"></div>
            <div className="avatar-knee-joint">
              <div className="joint-glow"></div>
            </div>
            <div className="leg-segment-lower"></div>
          </div>
          
          {/* Right Leg */}
          <div className="avatar-leg avatar-leg-right">
            <div className="leg-segment-upper"></div>
            <div className="avatar-knee-joint">
              <div className="joint-glow"></div>
            </div>
            <div className="leg-segment-lower"></div>
          </div>
        </div>

        {/* Energy Particles */}
        <div className="energy-particles">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
        </div>
      </div>

      <style jsx>{`
        .avatar-container {
          width: 450px;
          height: 550px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .avatar-3d {
          width: 280px;
          height: 480px;
          position: relative;
          transform-style: preserve-3d;
          filter: drop-shadow(0 0 50px rgba(6, 182, 212, 0.6));
          animation: float-gentle 4s ease-in-out infinite;
          will-change: transform;
        }

        /* Head - Enhanced with Face Structure */
        .avatar-head {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 110px;
          height: 115px;
          background: linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 50%, #000000 100%);
          border-radius: 25px 25px 15px 15px;
          box-shadow: 
            inset 3px 3px 20px rgba(255, 255, 255, 0.15),
            inset -3px -3px 15px rgba(0, 0, 0, 0.8),
            0 10px 30px rgba(0, 0, 0, 0.8);
          overflow: hidden;
          will-change: transform;
        }

        .face-plate {
          position: absolute;
          inset: 0;
          border-radius: inherit;
        }

        /* Face Contours */
        .face-contour-left,
        .face-contour-right {
          position: absolute;
          top: 20px;
          width: 25px;
          height: 70px;
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0.05), transparent);
          border-radius: 15px;
        }

        .face-contour-left {
          left: 8px;
          border-right: 1px solid rgba(6, 182, 212, 0.15);
        }

        .face-contour-right {
          right: 8px;
          border-left: 1px solid rgba(6, 182, 212, 0.15);
        }

        /* Eye Sockets */
        .eye-socket {
          position: absolute;
          top: 32px;
          width: 28px;
          height: 28px;
          background: radial-gradient(circle, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.7));
          border-radius: 50%;
          box-shadow: 
            inset 0 2px 8px rgba(0, 0, 0, 0.9),
            0 0 10px rgba(6, 182, 212, 0.2);
          border: 1px solid rgba(6, 182, 212, 0.3);
          overflow: hidden;
        }

        .eye-socket-left {
          left: 20px;
        }

        .eye-socket-right {
          right: 20px;
        }

        /* Eyes - Cursor Tracking */
        .eye {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 18px;
          height: 18px;
          margin-left: -9px;
          margin-top: -9px;
          background: radial-gradient(circle at 30% 30%, #06b6d4, #0891b2);
          border-radius: 50%;
          box-shadow: 
            0 0 20px rgba(6, 182, 212, 0.9),
            0 0 30px rgba(6, 182, 212, 0.6),
            inset 0 2px 6px rgba(255, 255, 255, 0.5);
          transition: none;
          will-change: transform;
        }

        .eye-pupil {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 8px;
          height: 8px;
          background: #000;
          border-radius: 50%;
          box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.8);
        }

        .eye-glow {
          position: absolute;
          top: -8px;
          left: -8px;
          width: 34px;
          height: 34px;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.6), transparent 70%);
          border-radius: 50%;
          filter: blur(10px);
          animation: eye-glow-pulse 2s ease-in-out infinite;
        }

        /* Visor strip - below eyes */
        .visor-strip {
          position: absolute;
          top: 70px;
          left: 15px;
          width: 80px;
          height: 20px;
          background: linear-gradient(90deg, 
            #06b6d4 0%, 
            #14b8a6 50%, 
            #06b6d4 100%
          );
          border-radius: 4px;
          box-shadow: 
            0 0 20px rgba(6, 182, 212, 0.9),
            0 0 35px rgba(6, 182, 212, 0.5),
            inset 0 2px 8px rgba(255, 255, 255, 0.4);
          animation: visor-scan 2s ease-in-out infinite;
        }

        .visor-glow-effect {
          position: absolute;
          top: 68px;
          left: 13px;
          width: 84px;
          height: 24px;
          background: radial-gradient(ellipse, rgba(6, 182, 212, 0.7), transparent 70%);
          filter: blur(12px);
          animation: glow-pulse 2s ease-in-out infinite;
        }

        .head-shine {
          position: absolute;
          top: 8px;
          left: 20px;
          width: 50px;
          height: 40px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.35), transparent);
          border-radius: 50% 30% 50% 30%;
          filter: blur(10px);
          animation: shine-move 4s ease-in-out infinite;
        }

        .head-reflection {
          position: absolute;
          top: 15px;
          right: 18px;
          width: 32px;
          height: 45px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.2), transparent);
          border-radius: 50%;
          filter: blur(6px);
        }

        /* Neck Joint */
        .avatar-neck {
          position: absolute;
          top: 112px;
          left: 50%;
          transform: translateX(-50%);
          width: 45px;
          height: 20px;
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          border-radius: 10px;
          box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.8);
        }

        .neck-joint-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 32px;
          height: 10px;
          border: 2px solid #06b6d4;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.8);
        }

        /* Torso - Scaled up */
        .avatar-torso {
          position: absolute;
          top: 135px;
          left: 50%;
          transform: translateX(-50%);
          width: 130px;
          height: 165px;
          background: linear-gradient(145deg, #1a1a1a 0%, #0f0f0f 50%, #000000 100%);
          border-radius: 30px;
          box-shadow: 
            inset 3px 3px 15px rgba(255, 255, 255, 0.1),
            inset -3px -3px 15px rgba(0, 0, 0, 0.8),
            0 12px 35px rgba(0, 0, 0, 0.6);
        }

        .torso-panel-left,
        .torso-panel-right {
          position: absolute;
          top: 25px;
          width: 45px;
          height: 115px;
          background: linear-gradient(145deg, #0a0a0a, #1a1a1a);
          border-radius: 15px;
          border: 1px solid rgba(6, 182, 212, 0.2);
        }

        .torso-panel-left {
          left: 10px;
        }

        .torso-panel-right {
          right: 10px;
        }

        .avatar-chest-plate {
          position: absolute;
          top: 30px;
          left: 50%;
          transform: translateX(-50%);
          width: 58px;
          height: 90px;
          background: linear-gradient(145deg, #000000, #1a1a1a);
          border-radius: 22px;
          border: 2px solid rgba(6, 182, 212, 0.4);
          box-shadow: 
            inset 0 2px 12px rgba(6, 182, 212, 0.3),
            0 0 25px rgba(6, 182, 212, 0.2);
        }

        .chest-lines {
          position: absolute;
          top: 12px;
          left: 50%;
          transform: translateX(-50%);
          width: 38px;
          height: 65px;
          border-top: 2px solid rgba(6, 182, 212, 0.3);
          border-bottom: 2px solid rgba(6, 182, 212, 0.3);
        }

        .avatar-core-light {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 26px;
          height: 26px;
          background: radial-gradient(circle, #06b6d4, #14b8a6);
          border-radius: 50%;
          box-shadow: 
            0 0 35px #06b6d4,
            0 0 60px rgba(6, 182, 212, 0.6),
            inset 0 0 12px rgba(255, 255, 255, 0.8);
          animation: core-pulse-enhanced 1.5s ease-in-out infinite;
        }

        .core-inner {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 12px;
          height: 12px;
          background: white;
          border-radius: 50%;
          animation: core-rotate 3s linear infinite;
        }

        /* Shoulders - Scaled up */
        .avatar-shoulder {
          position: absolute;
          top: 142px;
          width: 50px;
          height: 50px;
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          border-radius: 50%;
          box-shadow: 
            inset 2px 2px 12px rgba(255, 255, 255, 0.1),
            inset -2px -2px 10px rgba(0, 0, 0, 0.8),
            0 6px 18px rgba(0, 0, 0, 0.6);
        }

        .avatar-shoulder-left {
          left: 18px;
        }

        .avatar-shoulder-right {
          right: 18px;
        }

        .shoulder-cap {
          position: absolute;
          top: 6px;
          left: 6px;
          width: 38px;
          height: 38px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), transparent);
          border-radius: 50%;
          filter: blur(4px);
        }

        .avatar-joint {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 30px;
          height: 30px;
          background: radial-gradient(circle, #06b6d4, #14b8a6);
          border-radius: 50%;
          box-shadow: 
            0 0 18px rgba(6, 182, 212, 1),
            0 0 30px rgba(6, 182, 212, 0.6),
            inset 0 2px 6px rgba(255, 255, 255, 0.4);
          animation: joint-pulse 2s ease-in-out infinite;
        }

        .joint-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 38px;
          height: 38px;
          border: 2px solid rgba(6, 182, 212, 0.5);
          border-radius: 50%;
          animation: ring-rotate 4s linear infinite;
        }

        /* Arms - Scaled up */
        .avatar-arm {
          position: absolute;
          top: 185px;
          width: 35px;
          height: 115px;
        }

        .avatar-arm-left {
          left: 30px;
          animation: arm-swing-left 4s ease-in-out infinite;
        }

        .avatar-arm-right {
          right: 30px;
          animation: arm-swing-right 4s ease-in-out infinite;
        }

        .arm-segment-upper,
        .arm-segment-lower {
          width: 100%;
          height: 52px;
          background: linear-gradient(180deg, #1a1a1a, #0f0f0f);
          border-radius: 17px;
          box-shadow: 
            inset 1px 1px 6px rgba(255, 255, 255, 0.1),
            inset -1px -1px 6px rgba(0, 0, 0, 0.8),
            0 5px 14px rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(6, 182, 212, 0.2);
        }

        .arm-segment-lower {
          margin-top: 11px;
        }

        .avatar-elbow-joint {
          position: absolute;
          top: 54px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #14b8a6, #0a8a7a);
          border-radius: 50%;
          box-shadow: 
            0 0 14px rgba(20, 184, 166, 0.9),
            inset 0 1px 4px rgba(255, 255, 255, 0.3);
          z-index: 10;
        }

        .joint-glow {
          position: absolute;
          top: -6px;
          left: -6px;
          width: 32px;
          height: 32px;
          background: radial-gradient(circle, rgba(20, 184, 166, 0.6), transparent);
          border-radius: 50%;
          animation: joint-glow-pulse 2s ease-in-out infinite;
        }

        /* Hip Section - Scaled up */
        .avatar-hips {
          position: absolute;
          top: 295px;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 32px;
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          border-radius: 15px;
          box-shadow: 
            inset 0 2px 10px rgba(0, 0, 0, 0.8),
            0 5px 15px rgba(0, 0, 0, 0.6);
        }

        .hip-plate {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 75px;
          height: 18px;
          background: linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.2), transparent);
          border-radius: 10px;
        }

        /* Legs - Scaled up */
        .avatar-legs {
          position: absolute;
          top: 325px;
          left: 50%;
          transform: translateX(-50%);
          width: 115px;
          height: 150px;
          display: flex;
          justify-content: space-around;
        }

        .avatar-leg {
          width: 40px;
          height: 140px;
        }

        .leg-segment-upper,
        .leg-segment-lower {
          width: 100%;
          height: 62px;
          background: linear-gradient(180deg, #1a1a1a, #0a0a0a);
          border-radius: 20px;
          box-shadow: 
            inset 1px 1px 6px rgba(255, 255, 255, 0.1),
            inset -1px -1px 6px rgba(0, 0, 0, 0.8),
            0 5px 14px rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(6, 182, 212, 0.2);
        }

        .leg-segment-lower {
          margin-top: 16px;
        }

        .avatar-knee-joint {
          position: absolute;
          top: 62px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #14b8a6, #0a8a7a);
          border-radius: 50%;
          box-shadow: 
            0 0 14px rgba(20, 184, 166, 0.9),
            inset 0 1px 4px rgba(255, 255, 255, 0.3);
          z-index: 10;
        }

        /* Energy Particles */
        .energy-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          width: 7px;
          height: 7px;
          background: radial-gradient(circle, #06b6d4, transparent);
          border-radius: 50%;
          filter: blur(2px);
        }

        .particle-1 {
          top: 18%;
          left: 8%;
          animation: particle-float-1 3s ease-in-out infinite;
        }

        .particle-2 {
          top: 38%;
          right: 12%;
          animation: particle-float-2 4s ease-in-out infinite;
        }

        .particle-3 {
          top: 58%;
          left: 12%;
          animation: particle-float-3 3.5s ease-in-out infinite;
        }

        .particle-4 {
          top: 78%;
          right: 8%;
          animation: particle-float-4 4.5s ease-in-out infinite;
        }

        /* Animations */
        @keyframes float-gentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-18px);
          }
        }

        @keyframes eye-glow-pulse {
          0%, 100% {
            opacity: 0.7;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        @keyframes visor-scan {
          0%, 100% {
            opacity: 1;
            box-shadow: 
              0 0 20px rgba(6, 182, 212, 0.9),
              0 0 35px rgba(6, 182, 212, 0.5);
          }
          50% {
            opacity: 0.75;
            box-shadow: 
              0 0 30px rgba(6, 182, 212, 1),
              0 0 55px rgba(6, 182, 212, 0.7);
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            opacity: 0.8;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.12);
          }
        }

        @keyframes shine-move {
          0%, 100% {
            opacity: 0.6;
            transform: translate(0, 0);
          }
          50% {
            opacity: 0.85;
            transform: translate(12px, 6px);
          }
        }

        @keyframes core-pulse-enhanced {
          0%, 100% {
            opacity: 0.9;
            transform: translate(-50%, -50%) scale(1);
            box-shadow: 
              0 0 35px #06b6d4,
              0 0 60px rgba(6, 182, 212, 0.6);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.2);
            box-shadow: 
              0 0 45px #06b6d4,
              0 0 80px rgba(6, 182, 212, 0.8);
          }
        }

        @keyframes core-rotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes joint-pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            box-shadow: 0 0 18px rgba(6, 182, 212, 1);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.08);
            box-shadow: 0 0 28px rgba(6, 182, 212, 1);
          }
        }

        @keyframes joint-glow-pulse {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes ring-rotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes arm-swing-left {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(8deg);
          }
          75% {
            transform: rotate(-5deg);
          }
        }

        @keyframes arm-swing-right {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-8deg);
          }
          75% {
            transform: rotate(5deg);
          }
        }

        @keyframes particle-float-1 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(-22px, -35px);
          }
        }

        @keyframes particle-float-2 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(18px, -28px);
          }
        }

        @keyframes particle-float-3 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(-18px, -24px);
          }
        }

        @keyframes particle-float-4 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(24px, -40px);
          }
        }
      `}</style>
    </div>
  );
};

export default Avatar3D;
        .avatar-head {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 85px;
          height: 90px;
          background: linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 50%, #000000 100%);
          border-radius: 20px 20px 12px 12px;
          box-shadow: 
            inset 2px 2px 15px rgba(255, 255, 255, 0.15),
            inset -2px -2px 10px rgba(0, 0, 0, 0.8),
            0 8px 25px rgba(0, 0, 0, 0.8);
          animation: head-pulse 3s ease-in-out infinite;
          overflow: hidden;
        }

        .head-front-face {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          overflow: hidden;
        }

        .visor-strip {
          position: absolute;
          top: 35px;
          left: 12px;
          width: 61px;
          height: 28px;
          background: linear-gradient(90deg, 
            #06b6d4 0%, 
            #14b8a6 50%, 
            #06b6d4 100%
          );
          border-radius: 6px;
          box-shadow: 
            0 0 25px rgba(6, 182, 212, 1),
            0 0 40px rgba(6, 182, 212, 0.6),
            inset 0 2px 8px rgba(255, 255, 255, 0.4);
          animation: visor-scan 2s ease-in-out infinite;
        }

        .visor-glow-effect {
          position: absolute;
          top: 33px;
          left: 10px;
          width: 65px;
          height: 32px;
          background: radial-gradient(ellipse, rgba(6, 182, 212, 0.8), transparent 70%);
          filter: blur(15px);
          animation: glow-pulse 2s ease-in-out infinite;
        }

        .head-shine {
          position: absolute;
          top: 5px;
          left: 15px;
          width: 40px;
          height: 30px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.4), transparent);
          border-radius: 50% 30% 50% 30%;
          filter: blur(8px);
          animation: shine-move 4s ease-in-out infinite;
        }

        .head-reflection {
          position: absolute;
          top: 10px;
          right: 12px;
          width: 25px;
          height: 35px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.2), transparent);
          border-radius: 50%;
          filter: blur(5px);
        }

        /* Neck Joint */
        .avatar-neck {
          position: absolute;
          top: 88px;
          left: 50%;
          transform: translateX(-50%);
          width: 35px;
          height: 15px;
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          border-radius: 8px;
          box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.8);
        }

        .neck-joint-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 25px;
          height: 8px;
          border: 2px solid #06b6d4;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.8);
        }

        /* Torso - Enhanced */
        .avatar-torso {
          position: absolute;
          top: 105px;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 130px;
          background: linear-gradient(145deg, #1a1a1a 0%, #0f0f0f 50%, #000000 100%);
          border-radius: 25px;
          box-shadow: 
            inset 2px 2px 12px rgba(255, 255, 255, 0.1),
            inset -2px -2px 12px rgba(0, 0, 0, 0.8),
            0 10px 30px rgba(0, 0, 0, 0.6);
        }

        .torso-panel-left,
        .torso-panel-right {
          position: absolute;
          top: 20px;
          width: 35px;
          height: 90px;
          background: linear-gradient(145deg, #0a0a0a, #1a1a1a);
          border-radius: 12px;
          border: 1px solid rgba(6, 182, 212, 0.2);
        }

        .torso-panel-left {
          left: 8px;
        }

        .torso-panel-right {
          right: 8px;
        }

        .avatar-chest-plate {
          position: absolute;
          top: 25px;
          left: 50%;
          transform: translateX(-50%);
          width: 45px;
          height: 70px;
          background: linear-gradient(145deg, #000000, #1a1a1a);
          border-radius: 18px;
          border: 2px solid rgba(6, 182, 212, 0.4);
          box-shadow: 
            inset 0 2px 10px rgba(6, 182, 212, 0.3),
            0 0 20px rgba(6, 182, 212, 0.2);
        }

        .chest-lines {
          position: absolute;
          top: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 30px;
          height: 50px;
          border-top: 2px solid rgba(6, 182, 212, 0.3);
          border-bottom: 2px solid rgba(6, 182, 212, 0.3);
        }

        .avatar-core-light {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #06b6d4, #14b8a6);
          border-radius: 50%;
          box-shadow: 
            0 0 30px #06b6d4,
            0 0 50px rgba(6, 182, 212, 0.6),
            inset 0 0 10px rgba(255, 255, 255, 0.8);
          animation: core-pulse-enhanced 1.5s ease-in-out infinite;
        }

        .core-inner {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 10px;
          height: 10px;
          background: white;
          border-radius: 50%;
          animation: core-rotate 3s linear infinite;
        }

        /* Shoulders - Enhanced */
        .avatar-shoulder {
          position: absolute;
          top: 110px;
          width: 40px;
          height: 40px;
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          border-radius: 50%;
          box-shadow: 
            inset 2px 2px 10px rgba(255, 255, 255, 0.1),
            inset -2px -2px 8px rgba(0, 0, 0, 0.8),
            0 5px 15px rgba(0, 0, 0, 0.6);
        }

        .avatar-shoulder-left {
          left: 15px;
        }

        .avatar-shoulder-right {
          right: 15px;
        }

        .shoulder-cap {
          position: absolute;
          top: 5px;
          left: 5px;
          width: 30px;
          height: 30px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), transparent);
          border-radius: 50%;
          filter: blur(3px);
        }

        .avatar-joint {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 24px;
          height: 24px;
          background: radial-gradient(circle, #06b6d4, #14b8a6);
          border-radius: 50%;
          box-shadow: 
            0 0 15px rgba(6, 182, 212, 1),
            0 0 25px rgba(6, 182, 212, 0.6),
            inset 0 2px 5px rgba(255, 255, 255, 0.4);
          animation: joint-pulse 2s ease-in-out infinite;
        }

        .joint-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 30px;
          height: 30px;
          border: 2px solid rgba(6, 182, 212, 0.5);
          border-radius: 50%;
          animation: ring-rotate 4s linear infinite;
        }

        /* Arms - Enhanced */
        .avatar-arm {
          position: absolute;
          top: 145px;
          width: 28px;
          height: 90px;
        }

        .avatar-arm-left {
          left: 25px;
          animation: arm-swing-left 4s ease-in-out infinite;
        }

        .avatar-arm-right {
          right: 25px;
          animation: arm-swing-right 4s ease-in-out infinite;
        }

        .arm-segment-upper,
        .arm-segment-lower {
          width: 100%;
          height: 40px;
          background: linear-gradient(180deg, #1a1a1a, #0f0f0f);
          border-radius: 14px;
          box-shadow: 
            inset 1px 1px 5px rgba(255, 255, 255, 0.1),
            inset -1px -1px 5px rgba(0, 0, 0, 0.8),
            0 4px 12px rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(6, 182, 212, 0.2);
        }

        .arm-segment-lower {
          margin-top: 10px;
        }

        .avatar-elbow-joint {
          position: absolute;
          top: 42px;
          left: 50%;
          transform: translateX(-50%);
          width: 16px;
          height: 16px;
          background: radial-gradient(circle, #14b8a6, #0a8a7a);
          border-radius: 50%;
          box-shadow: 
            0 0 12px rgba(20, 184, 166, 0.9),
            inset 0 1px 3px rgba(255, 255, 255, 0.3);
          z-index: 10;
        }

        .joint-glow {
          position: absolute;
          top: -5px;
          left: -5px;
          width: 26px;
          height: 26px;
          background: radial-gradient(circle, rgba(20, 184, 166, 0.6), transparent);
          border-radius: 50%;
          animation: joint-glow-pulse 2s ease-in-out infinite;
        }

        /* Hip Section */
        .avatar-hips {
          position: absolute;
          top: 230px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 25px;
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          border-radius: 12px;
          box-shadow: 
            inset 0 2px 8px rgba(0, 0, 0, 0.8),
            0 4px 12px rgba(0, 0, 0, 0.6);
        }

        .hip-plate {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 60px;
          height: 15px;
          background: linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.2), transparent);
          border-radius: 8px;
        }

        /* Legs - Enhanced */
        .avatar-legs {
          position: absolute;
          top: 255px;
          left: 50%;
          transform: translateX(-50%);
          width: 90px;
          height: 120px;
          display: flex;
          justify-content: space-around;
        }

        .avatar-leg {
          width: 32px;
          height: 110px;
        }

        .leg-segment-upper,
        .leg-segment-lower {
          width: 100%;
          height: 48px;
          background: linear-gradient(180deg, #1a1a1a, #0a0a0a);
          border-radius: 16px;
          box-shadow: 
            inset 1px 1px 5px rgba(255, 255, 255, 0.1),
            inset -1px -1px 5px rgba(0, 0, 0, 0.8),
            0 4px 12px rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(6, 182, 212, 0.2);
        }

        .leg-segment-lower {
          margin-top: 14px;
        }

        .avatar-knee-joint {
          position: absolute;
          top: 48px;
          left: 50%;
          transform: translateX(-50%);
          width: 16px;
          height: 16px;
          background: radial-gradient(circle, #14b8a6, #0a8a7a);
          border-radius: 50%;
          box-shadow: 
            0 0 12px rgba(20, 184, 166, 0.9),
            inset 0 1px 3px rgba(255, 255, 255, 0.3);
          z-index: 10;
        }

        /* Energy Particles */
        .energy-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          width: 6px;
          height: 6px;
          background: radial-gradient(circle, #06b6d4, transparent);
          border-radius: 50%;
          filter: blur(2px);
        }

        .particle-1 {
          top: 20%;
          left: 10%;
          animation: particle-float-1 3s ease-in-out infinite;
        }

        .particle-2 {
          top: 40%;
          right: 15%;
          animation: particle-float-2 4s ease-in-out infinite;
        }

        .particle-3 {
          top: 60%;
          left: 15%;
          animation: particle-float-3 3.5s ease-in-out infinite;
        }

        .particle-4 {
          top: 80%;
          right: 10%;
          animation: particle-float-4 4.5s ease-in-out infinite;
        }

        /* Animations */
        @keyframes float-gentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes head-pulse {
          0%, 100% {
            box-shadow: 
              inset 2px 2px 15px rgba(255, 255, 255, 0.15),
              inset -2px -2px 10px rgba(0, 0, 0, 0.8),
              0 8px 25px rgba(0, 0, 0, 0.8);
          }
          50% {
            box-shadow: 
              inset 2px 2px 15px rgba(255, 255, 255, 0.2),
              inset -2px -2px 10px rgba(0, 0, 0, 0.8),
              0 8px 30px rgba(6, 182, 212, 0.3);
          }
        }

        @keyframes visor-scan {
          0%, 100% {
            opacity: 1;
            box-shadow: 
              0 0 25px rgba(6, 182, 212, 1),
              0 0 40px rgba(6, 182, 212, 0.6);
          }
          50% {
            opacity: 0.7;
            box-shadow: 
              0 0 35px rgba(6, 182, 212, 1),
              0 0 60px rgba(6, 182, 212, 0.8);
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            opacity: 0.8;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        @keyframes shine-move {
          0%, 100% {
            opacity: 0.6;
            transform: translate(0, 0);
          }
          50% {
            opacity: 0.9;
            transform: translate(10px, 5px);
          }
        }

        @keyframes core-pulse-enhanced {
          0%, 100% {
            opacity: 0.9;
            transform: translate(-50%, -50%) scale(1);
            box-shadow: 
              0 0 30px #06b6d4,
              0 0 50px rgba(6, 182, 212, 0.6);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.25);
            box-shadow: 
              0 0 40px #06b6d4,
              0 0 70px rgba(6, 182, 212, 0.8);
          }
        }

        @keyframes core-rotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes joint-pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            box-shadow: 0 0 15px rgba(6, 182, 212, 1);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
            box-shadow: 0 0 25px rgba(6, 182, 212, 1);
          }
        }

        @keyframes joint-glow-pulse {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes ring-rotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes arm-swing-left {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(8deg);
          }
          75% {
            transform: rotate(-5deg);
          }
        }

        @keyframes arm-swing-right {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-8deg);
          }
          75% {
            transform: rotate(5deg);
          }
        }

        @keyframes particle-float-1 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(-20px, -30px);
          }
        }

        @keyframes particle-float-2 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(15px, -25px);
          }
        }

        @keyframes particle-float-3 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(-15px, -20px);
          }
        }

        @keyframes particle-float-4 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(20px, -35px);
          }
        }
      `}</style>
    </div>
  );
};

export default Avatar3D;
