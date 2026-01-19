import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

const Projects = () => {
  const { portfolioData } = usePortfolio();
  const projects = portfolioData.projects;
  const [inView, setInView] = useState(false);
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
      id="projects"
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-black to-slate-900"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A showcase of applications I've developed and delivered
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className="bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:border-cyan-400 transition-all duration-500 overflow-hidden group transform hover:scale-105 hover:-rotate-1 hover:shadow-2xl hover:shadow-cyan-400/30"
              style={{
                animation: inView
                  ? `slideUp 0.6s ease-out ${index * 0.1}s both`
                  : 'none'
              }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.style.objectFit = 'cover';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-colors duration-500"></div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {project.name}
                  </h3>
                  {project.link !== '#' && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-slate-700 hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300 transform hover:scale-125 hover:rotate-12 hover:shadow-lg hover:shadow-cyan-400/50"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>

                <p className="text-gray-300 text-sm line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 transform hover:scale-110 transition-all duration-300"
                      style={{
                        animation: inView
                          ? `fadeIn 0.5s ease-out ${(index * 0.1) + (techIndex * 0.05)}s both`
                          : 'none'
                      }}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
