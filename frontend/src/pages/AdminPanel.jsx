import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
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
  Sparkles
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import PersonalInfoForm from '../admin/PersonalInfoForm';
import SkillsManager from '../admin/SkillsManager';
import ExperienceManager from '../admin/ExperienceManager';
import ProjectsManager from '../admin/ProjectsManager';
import ServicesManager from '../admin/ServicesManager';
import EducationManager from '../admin/EducationManager';
import ChangePassword from '../admin/ChangePassword';

const AdminPanel = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { value: 'profile', label: 'Profile', icon: User },
    { value: 'skills', label: 'Skills', icon: Code },
    { value: 'experience', label: 'Experience', icon: Briefcase },
    { value: 'projects', label: 'Projects', icon: FolderKanban },
    { value: 'services', label: 'Services', icon: Award },
    { value: 'education', label: 'Education', icon: GraduationCap },
    { value: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-400/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      {/* Header */}
      <header className="bg-slate-800/70 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50 animate-slide-down">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-400/10 rounded-lg">
                <Sparkles className="text-cyan-400" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
                <p className="text-sm text-gray-400">Manage your portfolio content</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 transform hover:scale-105"
              >
                <ExternalLink size={16} className="mr-2" />
                View Portfolio
              </Button>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="border-red-400/50 text-red-400 hover:bg-red-400 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                <LogOut size={18} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 relative z-10">
        <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700/50 p-6 shadow-2xl shadow-black/50 animate-fade-in">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-7 w-full bg-slate-700/30 rounded-xl p-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger 
                    key={tab.value}
                    value={tab.value} 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-400 data-[state=active]:to-teal-400 data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-400/30 transition-all duration-300 rounded-lg"
                  >
                    <Icon size={16} className="mr-2" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            <div className="mt-6 min-h-[500px]">
              <TabsContent value="profile" className="animate-tab-content">
                <PersonalInfoForm />
              </TabsContent>

              <TabsContent value="skills" className="animate-tab-content">
                <SkillsManager />
              </TabsContent>

              <TabsContent value="experience" className="animate-tab-content">
                <ExperienceManager />
              </TabsContent>

              <TabsContent value="projects" className="animate-tab-content">
                <ProjectsManager />
              </TabsContent>

              <TabsContent value="services" className="animate-tab-content">
                <ServicesManager />
              </TabsContent>

              <TabsContent value="education" className="animate-tab-content">
                <EducationManager />
              </TabsContent>

              <TabsContent value="settings" className="animate-tab-content">
                <ChangePassword />
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>

      <style jsx>{`
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes tab-content {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-down { animation: slide-down 0.4s ease-out; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        .animate-tab-content { animation: tab-content 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default AdminPanel;
