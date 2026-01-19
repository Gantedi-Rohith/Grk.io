import React from 'react';
import { Globe, Smartphone, Palette, Code, Database, Cloud, Shield, Zap } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card } from './ui/card';

const iconMap = {
  Globe: Globe,
  Smartphone: Smartphone,
  Palette: Palette,
  Code: Code,
  Database: Database,
  Cloud: Cloud,
  Shield: Shield,
  Zap: Zap
};

const Services = () => {
  const { portfolioData } = usePortfolio();
  const services = portfolioData?.services || [];
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-slate-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Professional services to bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <Card
                key={service.id}
                className="bg-slate-800/50 backdrop-blur-sm border-slate-700 hover:border-cyan-400 transition-all duration-300 p-8 text-center group transform hover:scale-105"
                style={{
                  animation: `fadeIn 0.6s ease-out ${index * 0.2}s both`
                }}
              >
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-cyan-400/10 rounded-full group-hover:bg-cyan-400/20 transition-colors">
                    <Icon className="text-cyan-400" size={40} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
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

export default Services;
