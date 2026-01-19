import React, { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Award, Briefcase } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card } from './ui/card';

const About = () => {
  const { portfolioData } = usePortfolio();
  const personalInfo = portfolioData.personalInfo;
  const stats = portfolioData.stats;
  const [inView, setInView] = useState(false);
  const [counters, setCounters] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    stats.forEach((stat, index) => {
      let currentStep = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        setCounters((prev) => {
          const newCounters = [...prev];
          newCounters[index] = Math.min(
            Math.round(increment * currentStep),
            stat.value
          );
          return newCounters;
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    });
  }, [inView]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-slate-900 to-black"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative group animate-float">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-lg blur opacity-60 group-hover:opacity-90 transition duration-500"></div>
              <div className="relative w-80 h-80 bg-slate-800 rounded-lg overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                <img
                  src="https://grkcodes.in/assets/img/me.JPG"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop";
                  }}
                />
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white animate-slide-in-right">{personalInfo.title}</h3>
            <p className="text-gray-300 leading-relaxed animate-fade-in-delayed">{personalInfo.bio}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-gray-300 transform hover:translate-x-2 transition-transform duration-300">
                <Calendar className="text-cyan-400" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Birthday</p>
                  <p className="font-medium">{personalInfo.birthday}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300 transform hover:translate-x-2 transition-transform duration-300">
                <Award className="text-cyan-400" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Degree</p>
                  <p className="font-medium">{personalInfo.degree}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300 transform hover:translate-x-2 transition-transform duration-300">
                <MapPin className="text-cyan-400" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">{personalInfo.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300 transform hover:translate-x-2 transition-transform duration-300">
                <Briefcase className="text-cyan-400" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Age</p>
                  <p className="font-medium">{personalInfo.age} years</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:border-cyan-400 transition-all duration-300 p-6 text-center group transform hover:scale-110 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-400/50"
              style={{
                animation: inView ? `popIn 0.5s ease-out ${index * 0.1}s both` : 'none'
              }}
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                {counters[index]}+
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in-delayed {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fade-in-delayed 1.2s ease-out;
        }
      `}</style>
    </section>
  );
};

export default About;
