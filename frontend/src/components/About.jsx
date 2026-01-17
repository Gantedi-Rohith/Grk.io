import React, { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Award, Briefcase } from 'lucide-react';
import { personalInfo, stats } from '../data/mock';
import { Card } from './ui/card';

const About = () => {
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
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>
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
              className="bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:border-cyan-400 transition-all duration-300 p-6 text-center group transform hover:scale-105"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-2">
                {counters[index]}+
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
