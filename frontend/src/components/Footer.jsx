import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const Footer = () => {
  const { portfolioData } = usePortfolio();
  const personalInfo = portfolioData?.personalInfo || {};
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-black border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-4">
              {personalInfo?.name || 'Portfolio'}
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Full Stack Developer & UI/UX Designer passionate about creating exceptional digital experiences.
            </p>
            <div className="flex gap-3">
              <a
                href={personalInfo?.social?.github || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo?.social?.linkedin || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personalInfo?.email || ''}`}
                className="p-2 bg-slate-800 hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Get in Touch</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${personalInfo?.email || ''}`}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {personalInfo?.email || 'Loading...'}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personalInfo?.phone || ''}`}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {personalInfo?.phone || 'Loading...'}
                </a>
              </li>
              <li className="text-gray-400">{personalInfo?.location || 'Loading...'}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
            © {currentYear} {personalInfo?.name || 'Portfolio'}. Made with{' '}
            <Heart className="text-red-500" size={16} fill="currentColor" /> and lots of coffee.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
