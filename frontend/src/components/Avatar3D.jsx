import React, { useEffect, useRef, useState } from 'react';

const Avatar3D = () => {
  const avatarRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = avatarRef.current?.getBoundingClientRect();
      if (rect) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 25;
        const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -25;
        
        setRotation({ x: rotateX, y: rotateY });
        setMousePos({ x: e.clientX, y: e.clientY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="avatar-container" style={{ perspective: '1500px' }}>
      <div
        ref={avatarRef}
        className="avatar-3d"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: 'transform 0.2s ease-out'
        }}
      >
        {/* Head - Enhanced Glossy Robotic Design */}
        <div className="avatar-head">
          <div className="head-front-face">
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
          width: 300px;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .avatar-3d {
          width: 200px;
          height: 350px;
          position: relative;
          transform-style: preserve-3d;
          filter: drop-shadow(0 0 30px rgba(6, 182, 212, 0.5));
        }

        /* Head */
        .avatar-head {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 70px;
          height: 80px;
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          border-radius: 15px 15px 10px 10px;
          box-shadow: 
            inset 0 2px 10px rgba(255, 255, 255, 0.1),
            0 5px 15px rgba(0, 0, 0, 0.5);
          animation: float 3s ease-in-out infinite;
        }

        .avatar-visor {
          position: absolute;
          top: 25px;
          left: 10px;
          width: 50px;
          height: 30px;
          background: linear-gradient(135deg, #06b6d4, #14b8a6);
          border-radius: 8px;
          box-shadow: 
            0 0 20px rgba(6, 182, 212, 0.8),
            inset 0 2px 5px rgba(255, 255, 255, 0.3);
          animation: visor-glow 2s ease-in-out infinite;
        }

        .avatar-visor-glow {
          position: absolute;
          top: 27px;
          left: 12px;
          width: 46px;
          height: 26px;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.6), transparent);
          border-radius: 8px;
          filter: blur(8px);
          animation: pulse 2s ease-in-out infinite;
        }

        /* Torso */
        .avatar-torso {
          position: absolute;
          top: 85px;
          left: 50%;
          transform: translateX(-50%);
          width: 90px;
          height: 120px;
          background: linear-gradient(145deg, #2a2a2a, #0f0f0f);
          border-radius: 20px;
          box-shadow: 
            inset 0 3px 15px rgba(255, 255, 255, 0.1),
            0 8px 20px rgba(0, 0, 0, 0.5);
        }

        .avatar-chest-plate {
          position: absolute;
          top: 15px;
          left: 15px;
          width: 60px;
          height: 80px;
          background: linear-gradient(145deg, #1a1a1a, #000000);
          border-radius: 15px;
          border: 2px solid rgba(6, 182, 212, 0.3);
          box-shadow: 
            inset 0 2px 8px rgba(6, 182, 212, 0.2),
            0 0 15px rgba(6, 182, 212, 0.3);
        }

        .avatar-core-light {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 15px;
          height: 15px;
          background: radial-gradient(circle, #06b6d4, transparent);
          border-radius: 50%;
          box-shadow: 0 0 20px #06b6d4;
          animation: core-pulse 1.5s ease-in-out infinite;
        }

        /* Shoulders */
        .avatar-shoulder {
          position: absolute;
          top: 90px;
          width: 35px;
          height: 35px;
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          border-radius: 50%;
          box-shadow: 
            inset 0 2px 8px rgba(255, 255, 255, 0.1),
            0 4px 12px rgba(0, 0, 0, 0.5);
        }

        .avatar-shoulder-left {
          left: 20px;
        }

        .avatar-shoulder-right {
          right: 20px;
        }

        .avatar-joint {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 20px;
          height: 20px;
          background: #06b6d4;
          border-radius: 50%;
          box-shadow: 
            0 0 10px rgba(6, 182, 212, 0.8),
            inset 0 1px 3px rgba(255, 255, 255, 0.3);
        }

        /* Arms */
        .avatar-arm {
          position: absolute;
          top: 120px;
          width: 25px;
          height: 80px;
          background: linear-gradient(180deg, #1a1a1a, #0f0f0f);
          border-radius: 12px;
          box-shadow: 
            inset 0 2px 5px rgba(255, 255, 255, 0.1),
            0 4px 10px rgba(0, 0, 0, 0.5);
        }

        .avatar-arm-left {
          left: 27px;
          animation: arm-swing-left 3s ease-in-out infinite;
        }

        .avatar-arm-right {
          right: 27px;
          animation: arm-swing-right 3s ease-in-out infinite;
        }

        .avatar-elbow-joint {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 12px;
          height: 12px;
          background: #14b8a6;
          border-radius: 50%;
          box-shadow: 0 0 8px rgba(20, 184, 166, 0.8);
        }

        /* Legs */
        .avatar-legs {
          position: absolute;
          top: 210px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 120px;
          display: flex;
          justify-content: space-around;
        }

        .avatar-leg {
          width: 30px;
          height: 100px;
          background: linear-gradient(180deg, #1a1a1a, #0a0a0a);
          border-radius: 15px;
          box-shadow: 
            inset 0 2px 5px rgba(255, 255, 255, 0.1),
            0 4px 10px rgba(0, 0, 0, 0.5);
        }

        .avatar-knee-joint {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 12px;
          height: 12px;
          background: #14b8a6;
          border-radius: 50%;
          box-shadow: 0 0 8px rgba(20, 184, 166, 0.8);
        }

        /* Animations */
        @keyframes float {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-10px);
          }
        }

        @keyframes visor-glow {
          0%, 100% {
            opacity: 1;
            box-shadow: 0 0 20px rgba(6, 182, 212, 0.8);
          }
          50% {
            opacity: 0.6;
            box-shadow: 0 0 30px rgba(6, 182, 212, 1);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        @keyframes core-pulse {
          0%, 100% {
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.3);
          }
        }

        @keyframes arm-swing-left {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }

        @keyframes arm-swing-right {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(-5deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Avatar3D;
