import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, ChevronDown } from 'lucide-react';
import { experience } from '../data/mock';
import { Card } from './ui/card';

const Experience = () => {
  const [inView, setInView] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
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
      className="py-20 bg-gradient-to-b from-slate-900 to-black"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-teal-400 transform md:-translate-x-1/2"></div>

          {experience.map((exp, index) => (
            <div
              key={exp.id}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:text-left'
              }`}
              style={{
                animation: inView
                  ? `fadeInUp 0.6s ease-out ${index * 0.2}s both`
                  : 'none'
              }}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-cyan-400 rounded-full transform -translate-x-1/2 md:translate-x-0 border-4 border-black z-10"></div>

              <Card className="ml-16 md:ml-0 bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:border-cyan-400 transition-all duration-300 p-6 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-cyan-400/10 rounded-lg group-hover:bg-cyan-400/20 transition-colors">
                      <Briefcase className="text-cyan-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-cyan-400 font-medium">{exp.company}</p>
                      <p className="text-gray-400 text-sm">{exp.location}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-400 bg-slate-700 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                </div>

                <p className="text-gray-300 mb-4">{exp.description}</p>

                <button
                  onClick={() =>
                    setExpandedId(expandedId === exp.id ? null : exp.id)
                  }
                  className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium"
                >
                  {expandedId === exp.id ? 'Hide' : 'Show'} Responsibilities
                  <ChevronDown
                    size={16}
                    className={`transform transition-transform ${
                      expandedId === exp.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedId === exp.id && (
                  <ul className="mt-4 space-y-2 border-t border-slate-700 pt-4">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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
