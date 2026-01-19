import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import { 
  LogOut, 
  User, 
  Briefcase, 
  FolderKanban, 
  Award, 
  Settings,
  GraduationCap,
  Code,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  Home,
  Eye,
  Link2,
  Shield
} from 'lucide-react';
import { Button } from '../components/ui/button';
import PersonalInfoForm from '../admin/PersonalInfoForm';
import SkillsManager from '../admin/SkillsManager';
import ExperienceManager from '../admin/ExperienceManager';
import ProjectsManager from '../admin/ProjectsManager';
import ServicesManager from '../admin/ServicesManager';
import EducationManager from '../admin/EducationManager';
import SettingsPanel from '../admin/SettingsPanel';

const AdminPanel = () => {
  const { logout } = useAuth();
  const { portfolioData } = usePortfolio();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: User, description: 'Personal information' },
    { id: 'skills', label: 'Skills', icon: Code, description: 'Technical skills' },
    { id: 'experience', label: 'Experience', icon: Briefcase, description: 'Work history' },
    { id: 'projects', label: 'Projects', icon: FolderKanban, description: 'Portfolio projects' },
    { id: 'services', label: 'Services', icon: Award, description: 'Services offered' },
    { id: 'education', label: 'Education', icon: GraduationCap, description: 'Academic background' },
  ];

  const settingsItems = [
    { id: 'settings', label: 'Settings', icon: Settings, description: 'Visibility & Links' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return <PersonalInfoForm />;
      case 'skills': return <SkillsManager />;
      case 'experience': return <ExperienceManager />;
      case 'projects': return <ProjectsManager />;
      case 'services': return <ServicesManager />;
      case 'education': return <EducationManager />;
      case 'settings': return <SettingsPanel />;
      default: return <PersonalInfoForm />;
    }
  };

  const MenuItem = ({ item, isSettings = false }) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    
    return (
      <button
        onClick={() => {
          setActiveTab(item.id);
          if (isMobile) setSidebarOpen(false);
        }}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${
          isActive 
            ? 'bg-gradient-to-r from-cyan-500/20 to-teal-500/20 text-cyan-400 border border-cyan-500/30' 
            : 'text-gray-400 hover:text-white hover:bg-slate-700/50'
        }`}
      >
        {isActive && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-teal-400 rounded-r" />
        )}
        <div className={`p-2 rounded-lg transition-all duration-300 ${
          isActive ? 'bg-cyan-500/20' : 'bg-slate-700/50 group-hover:bg-slate-600/50'
        }`}>
          <Icon size={18} className={isActive ? 'text-cyan-400' : ''} />
        </div>
        {sidebarOpen && (
          <div className="flex-1 text-left animate-fade-in">
            <p className={`font-medium ${isActive ? 'text-white' : ''}`}>{item.label}</p>
            <p className="text-xs text-gray-500">{item.description}</p>
          </div>
        )}
        {sidebarOpen && isActive && (
          <ChevronRight size={16} className="text-cyan-400 animate-pulse" />
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a] flex">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] animate-blob" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[100px] animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] animate-blob animation-delay-4000" />
      </div>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:relative z-50 h-screen transition-all duration-500 ease-out ${
        sidebarOpen ? 'w-72' : 'w-20'
      } ${isMobile && !sidebarOpen ? '-translate-x-full' : 'translate-x-0'}`}>
        <div className="h-full bg-slate-900/80 backdrop-blur-xl border-r border-slate-700/50 flex flex-col">
          {/* Logo */}
          <div className="p-4 border-b border-slate-700/50">
            <div className="flex items-center justify-between">
              <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center w-full'}`}>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  <span className="text-black font-bold text-lg">
                    {portfolioData?.personalInfo?.name?.charAt(0) || 'A'}
                  </span>
                </div>
                {sidebarOpen && (
                  <div className="animate-fade-in">
                    <h2 className="font-bold text-white">Admin Panel</h2>
                    <p className="text-xs text-gray-500">Portfolio Manager</p>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-slate-700/50 text-gray-400 hover:text-white transition-all hidden lg:block"
              >
                {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            <div className="mb-4">
              {sidebarOpen && (
                <p className="text-xs text-gray-500 uppercase tracking-wider px-4 mb-2 animate-fade-in">Content</p>
              )}
              {menuItems.map((item) => (
                <MenuItem key={item.id} item={item} />
              ))}
            </div>
            
            <div className="pt-4 border-t border-slate-700/50">
              {sidebarOpen && (
                <p className="text-xs text-gray-500 uppercase tracking-wider px-4 mb-2 animate-fade-in">Configuration</p>
              )}
              {settingsItems.map((item) => (
                <MenuItem key={item.id} item={item} isSettings />
              ))}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-3 border-t border-slate-700/50 space-y-2">
            <button
              onClick={() => navigate('/')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 ${!sidebarOpen && 'justify-center'}`}
            >
              <Home size={18} />
              {sidebarOpen && <span className="animate-fade-in">View Portfolio</span>}
            </button>
            <button
              onClick={handleLogout}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 ${!sidebarOpen && 'justify-center'}`}
            >
              <LogOut size={18} />
              {sidebarOpen && <span className="animate-fade-in">Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-500 ${isMobile ? 'ml-0' : ''}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-slate-900/50 backdrop-blur-xl border-b border-slate-700/50">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              {isMobile && (
                <button 
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-lg hover:bg-slate-700/50 text-gray-400 hover:text-white transition-all"
                >
                  <Menu size={20} />
                </button>
              )}
              <div>
                <h1 className="text-xl font-bold text-white capitalize">{activeTab}</h1>
                <p className="text-sm text-gray-500">
                  {menuItems.find(m => m.id === activeTab)?.description || settingsItems.find(s => s.id === activeTab)?.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/')}
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hidden sm:flex"
              >
                <ExternalLink size={14} className="mr-2" />
                Preview Site
              </Button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 relative z-10">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 shadow-2xl animate-fade-in-up">
            {renderContent()}
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -30px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(30px, 10px) scale(1.05); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.4s ease-out; }
        .animate-blob { animation: blob 10s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};

export default AdminPanel;
