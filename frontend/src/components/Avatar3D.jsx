import React, { useEffect, useRef, useState } from 'react';

const Avatar3D = ({ expression = 'neutral', onHoverButton = null, onRobotClick = null }) => {
  const avatarRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const headRef = useRef(null);
  const mouthRef = useRef(null);
  const leftEyebrowRef = useRef(null);
  const rightEyebrowRef = useRef(null);
  const animationFrameRef = useRef(null);
  
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [microMovement, setMicroMovement] = useState({ x: 0, y: 0 });
  const [eyeScale, setEyeScale] = useState(1);
  const [mouthState, setMouthState] = useState('neutral');
  const [eyebrowAngle, setEyebrowAngle] = useState(0);
  
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });
  const targetEyePos = useRef({ x: 0, y: 0 });
  const currentEyePos = useRef({ x: 0, y: 0 });
  const lastMousePos = useRef({ x: 0, y: 0, time: Date.now() });
  const cursorSpeed = useRef(0);

  // Blink animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.4) { // 60% chance to blink
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 120); // Faster blink
      }
    }, 3500 + Math.random() * 2000); // Random interval between 3.5-5.5 seconds

    return () => clearInterval(blinkInterval);
  }, []);

  // Micro movements when idle
  useEffect(() => {
    const microMoveInterval = setInterval(() => {
      const moveX = (Math.random() - 0.5) * 2;
      const moveY = (Math.random() - 0.5) * 2;
      setMicroMovement({ x: moveX, y: moveY });
      
      setTimeout(() => {
        setMicroMovement({ x: 0, y: 0 });
      }, 1000);
    }, 5000 + Math.random() * 3000);

    return () => clearInterval(microMoveInterval);
  }, []);

  // Expression states based on props
  useEffect(() => {
    switch(expression) {
      case 'excited':
        setEyeScale(1.2); // More dramatic eye widening
        setMouthState('smile');
        setEyebrowAngle(-8); // More pronounced eyebrow raise
        break;
      case 'friendly':
        setEyeScale(1.08);
        setMouthState('gentle-smile');
        setEyebrowAngle(-3);
        break;
      case 'thinking':
        setEyeScale(0.92);
        setMouthState('neutral');
        setEyebrowAngle(4);
        break;
      default:
        setEyeScale(1);
        setMouthState('neutral');
        setEyebrowAngle(0);
    }
  }, [expression]);

  useEffect(() => {
    let lastTime = 0;
    
    const handleMouseMove = (e) => {
      const rect = avatarRef.current?.getBoundingClientRect();
      if (!rect) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate cursor speed
      const currentTime = Date.now();
      const timeDelta = currentTime - lastMousePos.current.time;
      if (timeDelta > 0) {
        const distance = Math.sqrt(
          Math.pow(e.clientX - lastMousePos.current.x, 2) +
          Math.pow(e.clientY - lastMousePos.current.y, 2)
        );
        cursorSpeed.current = distance / timeDelta;
      }
      lastMousePos.current = { x: e.clientX, y: e.clientY, time: currentTime };
      
      // Calculate angles with limits for natural movement
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      
      // Head rotation (limited to ±12 degrees for more subtle movement)
      const maxRotation = 12;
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
      const lerpFactor = 0.12; // Slightly faster for more responsive feel
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * lerpFactor;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * lerpFactor;
      
      // Smooth interpolation for eye position with faster response
      const eyeLerpFactor = 0.18;
      currentEyePos.current.x += (targetEyePos.current.x - currentEyePos.current.x) * eyeLerpFactor;
      currentEyePos.current.y += (targetEyePos.current.y - currentEyePos.current.y) * eyeLerpFactor;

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
          transform: `rotateX(${rotation.x + microMovement.y}deg) rotateY(${rotation.y + microMovement.x}deg)`,
          cursor: 'pointer'
        }}
        onClick={onRobotClick}
      >
        {/* Head - Enhanced with Face Structure and Depth */}
        <div 
          ref={headRef}
          className="avatar-head"
        >
          {/* Face plate with depth layers */}
          <div className="face-plate">
            <div className="face-depth-layer face-depth-1"></div>
            <div className="face-depth-layer face-depth-2"></div>
            
            <div className="face-contour-left"></div>
            <div className="face-contour-right"></div>
            
            {/* Eyebrows - Expressive */}
            <div 
              ref={leftEyebrowRef}
              className="eyebrow eyebrow-left"
              style={{
                transform: `rotate(${eyebrowAngle}deg)`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              <div className="eyebrow-glow"></div>
            </div>
            
            <div 
              ref={rightEyebrowRef}
              className="eyebrow eyebrow-right"
              style={{
                transform: `rotate(${-eyebrowAngle}deg)`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              <div className="eyebrow-glow"></div>
            </div>
            
            {/* Eye sockets with better depth */}
            <div className="eye-socket eye-socket-left">
              <div className="eye-socket-depth"></div>
              <div 
                ref={leftEyeRef}
                className={`eye eye-left ${isBlinking ? 'blinking' : ''}`}
                style={{
                  transform: `translate(${eyePosition.x}px, ${eyePosition.y}px) scale(${eyeScale})`,
                  transition: isBlinking ? 'transform 0.15s ease-out' : 'transform 0.3s ease-out'
                }}
              >
                <div className="eye-outer-ring"></div>
                <div className="eye-iris"></div>
                <div className="eye-pupil"></div>
                <div className="eye-highlight"></div>
                <div className="eye-glow"></div>
              </div>
            </div>
            
            <div className="eye-socket eye-socket-right">
              <div className="eye-socket-depth"></div>
              <div 
                ref={rightEyeRef}
                className={`eye eye-right ${isBlinking ? 'blinking' : ''}`}
                style={{
                  transform: `translate(${eyePosition.x}px, ${eyePosition.y}px) scale(${eyeScale})`,
                  transition: isBlinking ? 'transform 0.15s ease-out' : 'transform 0.3s ease-out'
                }}
              >
                <div className="eye-outer-ring"></div>
                <div className="eye-iris"></div>
                <div className="eye-pupil"></div>
                <div className="eye-highlight"></div>
                <div className="eye-glow"></div>
              </div>
            </div>

            {/* Mouth - Light strip with expressions */}
            <div 
              ref={mouthRef}
              className={`mouth-container mouth-${mouthState}`}
            >
              <div className="mouth-strip">
                <div className="mouth-segment mouth-segment-1"></div>
                <div className="mouth-segment mouth-segment-2"></div>
                <div className="mouth-segment mouth-segment-3"></div>
                <div className="mouth-segment mouth-segment-4"></div>
                <div className="mouth-segment mouth-segment-5"></div>
              </div>
              <div className="mouth-glow"></div>
            </div>

            {/* Cheek panels for depth */}
            <div className="cheek-panel cheek-panel-left"></div>
            <div className="cheek-panel cheek-panel-right"></div>
          </div>
          
          <div className="head-shine"></div>
          <div className="head-reflection"></div>
          <div className="head-panel-lines"></div>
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
          filter: drop-shadow(0 0 25px rgba(6, 182, 212, 0.3));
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

        /* Depth layers for 3D effect */
        .face-depth-layer {
          position: absolute;
          border-radius: inherit;
        }

        .face-depth-1 {
          inset: 3px;
          background: linear-gradient(145deg, rgba(26, 26, 26, 0.8), transparent);
          box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.6);
        }

        .face-depth-2 {
          inset: 6px;
          background: linear-gradient(145deg, rgba(10, 10, 10, 0.5), transparent);
        }

        /* Face Contours */
        .face-contour-left,
        .face-contour-right {
          position: absolute;
          top: 20px;
          width: 28px;
          height: 75px;
          background: linear-gradient(to bottom, 
            rgba(255, 255, 255, 0.08) 0%,
            rgba(6, 182, 212, 0.05) 30%,
            transparent 70%
          );
          border-radius: 15px;
          box-shadow: inset 0 1px 3px rgba(6, 182, 212, 0.2);
        }

        .face-contour-left {
          left: 8px;
          border-right: 1px solid rgba(6, 182, 212, 0.2);
        }

        .face-contour-right {
          right: 8px;
          border-left: 1px solid rgba(6, 182, 212, 0.2);
        }

        /* Eyebrows - Expressive */
        .eyebrow {
          position: absolute;
          top: 22px;
          width: 24px;
          height: 4px;
          background: linear-gradient(90deg, 
            transparent 0%,
            rgba(6, 182, 212, 0.8) 20%,
            rgba(6, 182, 212, 0.9) 50%,
            rgba(6, 182, 212, 0.8) 80%,
            transparent 100%
          );
          border-radius: 2px;
          transform-origin: center;
          box-shadow: 0 0 8px rgba(6, 182, 212, 0.5);
        }

        .eyebrow-left {
          left: 21px;
        }

        .eyebrow-right {
          right: 21px;
        }

        .eyebrow-glow {
          position: absolute;
          inset: -3px;
          background: radial-gradient(ellipse, rgba(6, 182, 212, 0.4), transparent 70%);
          filter: blur(4px);
          animation: eyebrow-glow-pulse 3s ease-in-out infinite;
        }

        /* Eye Sockets with depth */
        .eye-socket {
          position: absolute;
          top: 35px;
          width: 30px;
          height: 30px;
          background: radial-gradient(circle at center, 
            rgba(0, 0, 0, 0.95) 0%,
            rgba(0, 0, 0, 0.8) 70%,
            rgba(0, 0, 0, 0.6) 100%
          );
          border-radius: 50%;
          box-shadow: 
            inset 0 3px 12px rgba(0, 0, 0, 0.9),
            inset 0 -2px 8px rgba(6, 182, 212, 0.1),
            0 0 12px rgba(6, 182, 212, 0.25);
          border: 1px solid rgba(6, 182, 212, 0.35);
          overflow: hidden;
        }

        .eye-socket-left {
          left: 19px;
        }

        .eye-socket-right {
          right: 19px;
        }

        .eye-socket-depth {
          position: absolute;
          inset: 2px;
          background: radial-gradient(circle, transparent 40%, rgba(0, 0, 0, 0.8) 100%);
          border-radius: 50%;
        }

        /* Eyes - Enhanced with multiple layers */
        .eye {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 20px;
          height: 20px;
          margin-left: -10px;
          margin-top: -10px;
          border-radius: 50%;
          transition: none;
          will-change: transform;
        }

        .eye.blinking {
          transform: scaleY(0.05) !important;
          transition: transform 0.08s ease-in-out !important;
        }

        .eye-outer-ring {
          position: absolute;
          inset: -2px;
          border: 2px solid rgba(6, 182, 212, 0.4);
          border-radius: 50%;
          box-shadow: 0 0 8px rgba(6, 182, 212, 0.6);
          animation: ring-pulse 2s ease-in-out infinite;
        }

        .eye-iris {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 35% 35%, 
            #14b8a6 0%,
            #06b6d4 40%,
            #0891b2 100%
          );
          border-radius: 50%;
          box-shadow: 
            inset 0 2px 8px rgba(255, 255, 255, 0.4),
            inset 0 -2px 6px rgba(0, 0, 0, 0.6),
            0 0 20px rgba(6, 182, 212, 0.8);
        }

        .eye-pupil {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 9px;
          height: 9px;
          background: radial-gradient(circle at 40% 40%, 
            #000 0%,
            #000 60%,
            rgba(0, 0, 0, 0.8) 100%
          );
          border-radius: 50%;
          box-shadow: 
            inset 0 1px 3px rgba(0, 0, 0, 0.9),
            0 0 4px rgba(0, 0, 0, 0.5);
        }

        .eye-highlight {
          position: absolute;
          top: 25%;
          left: 30%;
          width: 6px;
          height: 6px;
          background: radial-gradient(circle, 
            rgba(255, 255, 255, 0.9) 0%,
            rgba(255, 255, 255, 0.6) 50%,
            transparent 100%
          );
          border-radius: 50%;
          filter: blur(1px);
        }

        .eye-glow {
          position: absolute;
          top: -10px;
          left: -10px;
          width: 40px;
          height: 40px;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.35), transparent 70%);
          border-radius: 50%;
          filter: blur(10px);
          animation: eye-glow-pulse 2s ease-in-out infinite;
        }

        /* Mouth - Light strip with expressions */
        .mouth-container {
          position: absolute;
          top: 72px;
          left: 50%;
          transform: translateX(-50%);
          width: 70px;
          height: 18px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .mouth-strip {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          gap: 3px;
          justify-content: center;
          align-items: center;
          filter: drop-shadow(0 0 8px rgba(6, 182, 212, 0.6));
        }

        .mouth-segment {
          width: 10px;
          height: 100%;
          background: linear-gradient(180deg, 
            #06b6d4 0%,
            #14b8a6 50%,
            #06b6d4 100%
          );
          border-radius: 2px;
          box-shadow: 
            inset 0 1px 3px rgba(255, 255, 255, 0.4),
            0 0 6px rgba(6, 182, 212, 0.8);
          transition: all 0.3s ease-out;
        }

        /* Mouth expressions - More pronounced */
        .mouth-neutral .mouth-strip {
          transform: scaleX(0.95) scaleY(1);
        }

        .mouth-neutral .mouth-segment {
          height: 100%;
          opacity: 0.9;
        }

        .mouth-smile .mouth-strip {
          transform: scaleX(1.15) scaleY(1.05);
        }

        .mouth-smile .mouth-segment-1,
        .mouth-smile .mouth-segment-5 {
          height: 50%;
          align-self: flex-end;
          opacity: 1;
        }

        .mouth-smile .mouth-segment-2,
        .mouth-smile .mouth-segment-4 {
          height: 85%;
          align-self: flex-end;
          opacity: 1;
        }

        .mouth-smile .mouth-segment-3 {
          height: 100%;
          opacity: 1;
        }

        .mouth-gentle-smile .mouth-strip {
          transform: scaleX(1.08) scaleY(1.02);
        }

        .mouth-gentle-smile .mouth-segment-1,
        .mouth-gentle-smile .mouth-segment-5 {
          height: 75%;
          align-self: flex-end;
          opacity: 1;
        }

        .mouth-gentle-smile .mouth-segment-2,
        .mouth-gentle-smile .mouth-segment-4 {
          height: 92%;
          align-self: flex-end;
          opacity: 1;
        }

        .mouth-glow {
          position: absolute;
          inset: -5px;
          background: radial-gradient(ellipse, rgba(6, 182, 212, 0.25), transparent 70%);
          filter: blur(8px);
          animation: mouth-glow-pulse 2.5s ease-in-out infinite;
        }

        /* Cheek panels for depth */
        .cheek-panel {
          position: absolute;
          top: 50px;
          width: 22px;
          height: 35px;
          background: linear-gradient(145deg, 
            rgba(26, 26, 26, 0.6),
            rgba(10, 10, 10, 0.8)
          );
          border-radius: 8px;
          box-shadow: 
            inset 1px 1px 3px rgba(255, 255, 255, 0.05),
            inset -1px -1px 3px rgba(0, 0, 0, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.15);
        }

        .cheek-panel-left {
          left: 10px;
        }

        .cheek-panel-right {
          right: 10px;
        }

        .head-panel-lines {
          position: absolute;
          inset: 10px;
          border-radius: inherit;
          border-top: 1px solid rgba(6, 182, 212, 0.1);
          border-bottom: 1px solid rgba(6, 182, 212, 0.1);
          pointer-events: none;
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

        @keyframes eyebrow-glow-pulse {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        @keyframes ring-pulse {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        @keyframes mouth-glow-pulse {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.08);
          }
        }
      `}</style>
    </div>
  );
};

export default Avatar3D;
