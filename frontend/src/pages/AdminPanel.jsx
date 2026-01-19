import React, { useState } from 'react';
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
  Code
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
              <p className="text-sm text-gray-400">Manage your portfolio content</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
              >
                View Portfolio
              </Button>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="border-red-400 text-red-400 hover:bg-red-400 hover:text-white"
              >
                <LogOut size={18} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-7 w-full bg-slate-700/50">
              <TabsTrigger value="profile" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-black">
                <User size={16} className="mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="skills" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-black">
                <Code size={16} className="mr-2" />
                Skills
              </TabsTrigger>
              <TabsTrigger value="experience" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-black">
                <Briefcase size={16} className="mr-2" />
                Experience
              </TabsTrigger>
              <TabsTrigger value="projects" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-black">
                <FolderKanban size={16} className="mr-2" />
                Projects
              </TabsTrigger>
              <TabsTrigger value="services" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-black">
                <Award size={16} className="mr-2" />
                Services
              </TabsTrigger>
              <TabsTrigger value="education" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-black">
                <GraduationCap size={16} className="mr-2" />
                Education
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-black">
                <Settings size={16} className="mr-2" />
                Settings
              </TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="profile">
                <PersonalInfoForm />
              </TabsContent>

              <TabsContent value="skills">
                <SkillsManager />
              </TabsContent>

              <TabsContent value="experience">
                <ExperienceManager />
              </TabsContent>

              <TabsContent value="projects">
                <ProjectsManager />
              </TabsContent>

              <TabsContent value="services">
                <ServicesManager />
              </TabsContent>

              <TabsContent value="education">
                <EducationManager />
              </TabsContent>

              <TabsContent value="settings">
                <ChangePassword />
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default AdminPanel;
