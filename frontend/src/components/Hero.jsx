import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { usePortfolio } from '../context/PortfolioContext';
import Avatar3D from './Avatar3D';

const Hero = () => {
  const { portfolioData } = usePortfolio();
  const personalInfo = portfolioData.personalInfo;
  const navigate = useNavigate();
  
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [robotExpression, setRobotExpression] = useState('neutral');
  const [clickCount, setClickCount] = useState(0);

  const titles = ['UI/UX Designer', 'Full Stack Developer', 'Web & App Developer'];

  const handleRobotClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount === 5) {
      navigate('/admin-login');
      setClickCount(0);
    } else if (newCount >= 3) {
      // Show visual feedback
      setRobotExpression('excited');
      setTimeout(() => setRobotExpression('neutral'), 500);
    }
  };

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % titles.length;
      const fullText = titles[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating 3D shapes with enhanced animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="floating-shape absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 rounded-3xl transform rotate-45 animate-float-slow" 
        />
        <div 
          className="floating-shape absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-cyan-400/10 to-teal-400/10 rounded-full animate-float-medium" 
        />
        <div 
          className="floating-shape absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-br from-cyan-400/10 to-teal-400/10 rounded-2xl transform -rotate-12 animate-float-fast" 
        />
        <div 
          className="floating-shape absolute bottom-40 right-1/4 w-28 h-28 bg-gradient-to-br from-cyan-400/15 to-teal-400/15 rounded-3xl transform rotate-45 animate-float-medium" 
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center max-w-7xl mx-auto pt-20 md:pt-0">
          {/* Left Side - Text Content */}
          <div className="space-y-4 md:space-y-6 animate-fade-in-up text-center md:text-left order-2 md:order-1">
            <div className="inline-block animate-bounce-slow">
              <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full text-cyan-400 text-xs sm:text-sm font-medium mb-2 md:mb-4 backdrop-blur-sm">
                Welcome to my portfolio
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 md:mb-4 animate-slide-down leading-tight">
              Hi, I'm <br className="sm:hidden" /><span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                {personalInfo.name}
              </span>
            </h1>

            <div className="h-7 sm:h-8 mb-2">
              <p className="text-lg sm:text-xl md:text-2xl text-gray-300">
                <span className="text-cyan-400">{text}</span>
                <span className="animate-blink">|</span>
              </p>
            </div>

            <p className="text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl mx-auto md:mx-0 mb-6 md:mb-8 animate-fade-in px-2 sm:px-0">
              Crafting exceptional digital experiences through innovative design and robust development
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start mb-6 md:mb-8 animate-fade-in-up px-4 sm:px-0">
              <Button
                size="lg"
                className="group relative bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 text-black font-semibold transition-all duration-500 transform hover:scale-105 md:hover:scale-110 hover:shadow-2xl hover:shadow-cyan-400/60 overflow-hidden w-full sm:w-auto"
                onClick={(e) => scrollToSection(e, '#projects')}
                onMouseEnter={() => setRobotExpression('excited')}
                onMouseLeave={() => setRobotExpression('neutral')}
                data-testid="view-my-work-btn"
              >
                <span className="relative z-10 flex items-center justify-center">
                  View My Work
                  <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" size={20} />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 skew-x-12" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 transform hover:scale-105 md:hover:scale-110 backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-400/30 w-full sm:w-auto"
                onClick={(e) => scrollToSection(e, '#contact')}
                onMouseEnter={() => setRobotExpression('friendly')}
                onMouseLeave={() => setRobotExpression('neutral')}
                data-testid="get-in-touch-btn"
              >
                Get In Touch
              </Button>
            </div>

            <div className="flex gap-3 sm:gap-4 justify-center md:justify-start animate-fade-in">
              <a
                href={personalInfo?.social?.github || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 bg-slate-800/50 backdrop-blur-sm hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110 md:hover:scale-125 hover:rotate-12 hover:shadow-lg hover:shadow-cyan-400/50"
              >
                <Github size={20} className="sm:w-6 sm:h-6" />
              </a>
              <a
                href={personalInfo?.social?.linkedin || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 bg-slate-800/50 backdrop-blur-sm hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110 md:hover:scale-125 hover:rotate-12 hover:shadow-lg hover:shadow-cyan-400/50"
              >
                <Linkedin size={20} className="sm:w-6 sm:h-6" />
              </a>
              <a
                href={`mailto:${personalInfo?.email || ''}`}
                className="p-2.5 sm:p-3 bg-slate-800/50 backdrop-blur-sm hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110 md:hover:scale-125 hover:rotate-12 hover:shadow-lg hover:shadow-cyan-400/50"
              >
                <Mail size={20} className="sm:w-6 sm:h-6" />
              </a>
            </div>
          </div>

          {/* Right Side - 3D Avatar */}
          <div className="flex justify-center items-center animate-fade-in order-1 md:order-2 mb-4 md:mb-0">
            <div className="w-64 sm:w-72 md:w-full max-w-md">
              <Avatar3D expression={robotExpression} onRobotClick={handleRobotClick} />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(45deg); }
          50% { transform: translateY(-30px) rotate(55deg); }
        }
        
        @keyframes float-medium {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-fast {
          0%, 100% { transform: translateY(0) rotate(-12deg); }
          50% { transform: translateY(-25px) rotate(-2deg); }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes bounce-horizontal {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes pulse-slow {
          0%, 100% { box-shadow: 0 0 20px rgba(6, 182, 212, 0.5); }
          50% { box-shadow: 0 0 40px rgba(6, 182, 212, 0.8); }
        }

        .floating-shape {
          filter: blur(40px);
        }

        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }

        .animate-float-medium {
          animation: float-medium 6s ease-in-out infinite;
        }

        .animate-float-fast {
          animation: float-fast 5s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }

        .animate-slide-down {
          animation: slide-down 1s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 1.5s ease-out;
        }

        .animate-blink {
          animation: blink 1s infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-bounce-horizontal {
          animation: bounce-horizontal 1.5s ease-in-out infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
