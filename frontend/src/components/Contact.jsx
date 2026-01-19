import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { portfolioData } = usePortfolio();
  const personalInfo = portfolioData.personalInfo;
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon."
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-black to-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-teal-400 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Let's discuss your project and bring your ideas to life
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <p className="text-gray-300 mb-8">
                Feel free to reach out through any of these channels. I'm always open to discussing new projects and opportunities.
              </p>
            </div>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-6 hover:border-cyan-400 transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-cyan-400/10 rounded-full">
                  <Mail className="text-cyan-400" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <a
                    href={`mailto:${personalInfo?.email || ''}`}
                    className="text-white hover:text-cyan-400 transition-colors"
                  >
                    {personalInfo?.email || 'Loading...'}
                  </a>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-6 hover:border-cyan-400 transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-cyan-400/10 rounded-full">
                  <Phone className="text-cyan-400" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <a
                    href={`tel:${personalInfo?.phone || ''}`}
                    className="text-white hover:text-cyan-400 transition-colors"
                  >
                    {personalInfo?.phone || 'Loading...'}
                  </a>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-6 hover:border-cyan-400 transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-cyan-400/10 rounded-full">
                  <MapPin className="text-cyan-400" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white">{personalInfo?.location || 'Loading...'}</p>
                </div>
              </div>
            </Card>

            <div className="flex gap-4">
              <a
                href={personalInfo?.social?.github || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800 hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110"
              >
                <Github size={24} />
              </a>
              <a
                href={personalInfo?.social?.linkedin || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800 hover:bg-cyan-400 text-gray-300 hover:text-black rounded-full transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-500 focus:border-cyan-400"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-500 focus:border-cyan-400"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-500 focus:border-cyan-400"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-500 focus:border-cyan-400"
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-semibold transition-all duration-300 transform hover:scale-105"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2" size={18} />
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
