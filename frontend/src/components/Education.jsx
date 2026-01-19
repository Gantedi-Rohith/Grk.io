import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card } from './ui/card';
import { GraduationCap, School, Book, Award, Medal } from 'lucide-react';

const logoMap = {
  GraduationCap: GraduationCap,
  School: School,
  Book: Book,
  Award: Award,
  Certificate: Medal
};

const Education = () => {
  const { portfolioData } = usePortfolio();
  const education = portfolioData?.education || [];

  if (education.length === 0) return null;

  return (
    <section id="education" className="py-20 bg-gradient-to-b from-black to-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Academic background and qualifications
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => {
            const Logo = logoMap[edu.logo] || GraduationCap;
            return (
              <Card
                key={edu.id || index}
                className="bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:border-cyan-400/50 transition-all duration-300 p-6 group"
                style={{
                  animation: `slideIn 0.6s ease-out ${index * 0.15}s both`
                }}
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-cyan-400/10 rounded-xl group-hover:bg-cyan-400/20 transition-colors shrink-0">
                    <Logo className="text-cyan-400" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-cyan-400 font-medium mt-1">{edu.institution}</p>
                    <p className="text-gray-400 text-sm mt-1">{edu.period}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Education;
