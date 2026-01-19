import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, MapPin, Calendar, ChevronRight, Award, TrendingUp } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card } from './ui/card';

const Experience = () => {
  const { portfolioData } = usePortfolio();
  const experience = portfolioData.experience;
  const [inView, setInView] = useState(false);
  const [selectedExp, setSelectedExp] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 relative overflow-hidden"
    >
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl animate-pulse-slower"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in">
            Professional <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            My career path and professional achievements
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <Card
                key={exp.id}
                className="bg-slate-800/30 backdrop-blur-md border-slate-700/50 hover:border-cyan-400/50 transition-all duration-500 overflow-hidden group"
                style={{
                  animation: inView
                    ? `slideInFromSide 0.8s ease-out ${index * 0.2}s both`
                    : 'none',
                  transform: selectedExp === exp.id ? 'scale(1.02)' : 'scale(1)'
                }}
                onClick={() => setSelectedExp(selectedExp === exp.id ? null : exp.id)}
              >
                <div className="p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Icon with animated border */}
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-xl blur group-hover:blur-lg transition-all duration-300"></div>
                        <div className="relative p-4 bg-slate-900 rounded-xl group-hover:scale-110 transition-transform duration-300">
                          <Briefcase className="text-cyan-400" size={28} />
                        </div>
                      </div>

                      {/* Title and company */}
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 mb-2">
                          {exp.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-gray-300">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="text-cyan-400" size={18} />
                            <span className="font-semibold text-cyan-400">{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="text-gray-400" size={16} />
                            <span className="text-sm">{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Period badge */}
                    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-400/10 to-teal-400/10 border border-cyan-400/30 rounded-full backdrop-blur-sm">
                      <Calendar className="text-cyan-400" size={16} />
                      <span className="text-sm text-cyan-400 font-medium">{exp.period}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6 pl-0 md:pl-20">
                    <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                  </div>

                  {/* Responsibilities toggle */}
                  <div className="pl-0 md:pl-20">
                    <button
                      className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium group/btn mb-4"
                    >
                      <ChevronRight
                        size={18}
                        className={`transform transition-transform duration-300 ${
                          selectedExp === exp.id ? 'rotate-90' : ''
                        }`}
                      />
                      <span>Key Achievements & Responsibilities</span>
                      <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/50 to-transparent group-hover/btn:from-cyan-400 transition-colors"></div>
                    </button>

                    {/* Animated responsibilities list */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        selectedExp === exp.id ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="space-y-3 pt-2">
                        {exp.responsibilities.map((resp, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 group/item"
                            style={{
                              animation: selectedExp === exp.id
                                ? `fadeInLeft 0.5s ease-out ${idx * 0.1}s both`
                                : 'none'
                            }}
                          >
                            <div className="mt-1.5">
                              <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full group-hover/item:scale-150 transition-transform duration-300"></div>
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed flex-1 group-hover/item:text-white transition-colors">
                              {resp}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover indicator */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInFromSide {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }

        @keyframes pulse-slower {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.15);
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 6s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;