import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Globe, 
  Save, 
  Loader2, 
  CheckCircle,
  Eye,
  EyeOff,
  Link2,
  Shield,
  Lock,
  AlertCircle,
  Twitter,
  ExternalLink
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const SettingsPanel = () => {
  const { portfolioData, updatePersonalInfo } = usePortfolio();
  const { changePassword } = useAuth();
  const { toast } = useToast();
  
  // Social Links State
  const [socialLinks, setSocialLinks] = useState({
    github: '',
    linkedin: '',
    twitter: '',
    email: ''
  });
  const [savingLinks, setSavingLinks] = useState(false);
  const [linksSaved, setLinksSaved] = useState(false);

  // Section Visibility State
  const [sectionVisibility, setSectionVisibility] = useState({
    about: true,
    skills: true,
    experience: true,
    projects: true,
    services: true,
    education: true,
    contact: true
  });
  const [savingVisibility, setSavingVisibility] = useState(false);
  const [visibilitySaved, setVisibilitySaved] = useState(false);

  // Password State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Load initial data
  useEffect(() => {
    if (portfolioData?.personalInfo) {
      setSocialLinks({
        github: portfolioData.personalInfo.social?.github || '',
        linkedin: portfolioData.personalInfo.social?.linkedin || '',
        twitter: portfolioData.personalInfo.social?.twitter || '',
        email: portfolioData.personalInfo.email || ''
      });
      
      // Load visibility settings if they exist
      if (portfolioData.personalInfo.sectionVisibility) {
        setSectionVisibility(portfolioData.personalInfo.sectionVisibility);
      }
    }
  }, [portfolioData]);

  // Save Social Links
  const handleSaveLinks = async () => {
    setSavingLinks(true);
    try {
      await updatePersonalInfo({
        ...portfolioData.personalInfo,
        email: socialLinks.email,
        social: {
          github: socialLinks.github,
          linkedin: socialLinks.linkedin,
          twitter: socialLinks.twitter
        }
      });
      setLinksSaved(true);
      toast({ title: "✓ Links Saved", description: "Your social links have been updated" });
      setTimeout(() => setLinksSaved(false), 3000);
    } catch (err) {
      toast({ title: "Error", description: "Failed to save links", variant: "destructive" });
    } finally {
      setSavingLinks(false);
    }
  };

  // Save Section Visibility
  const handleSaveVisibility = async () => {
    setSavingVisibility(true);
    try {
      await updatePersonalInfo({
        ...portfolioData.personalInfo,
        sectionVisibility
      });
      setVisibilitySaved(true);
      toast({ title: "✓ Visibility Saved", description: "Section visibility settings updated" });
      setTimeout(() => setVisibilitySaved(false), 3000);
    } catch (err) {
      toast({ title: "Error", description: "Failed to save visibility settings", variant: "destructive" });
    } finally {
      setSavingVisibility(false);
    }
  };

  // Handle Password Change
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    setSavingPassword(true);
    try {
      const success = await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      if (success) {
        toast({ title: "✓ Password Changed", description: "Your password has been updated" });
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setPasswordError('Current password is incorrect');
      }
    } catch (err) {
      setPasswordError('Failed to change password');
    } finally {
      setSavingPassword(false);
    }
  };

  const sections = [
    { key: 'about', label: 'About Section', description: 'Personal bio and details' },
    { key: 'skills', label: 'Skills Section', description: 'Technical skills showcase' },
    { key: 'experience', label: 'Experience Section', description: 'Work history timeline' },
    { key: 'projects', label: 'Projects Section', description: 'Portfolio projects' },
    { key: 'services', label: 'Services Section', description: 'Services you offer' },
    { key: 'education', label: 'Education Section', description: 'Academic background' },
    { key: 'contact', label: 'Contact Section', description: 'Contact form and info' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Social Links Section */}
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 p-6 hover:border-cyan-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Link2 className="text-cyan-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Social Links</h3>
            <p className="text-sm text-gray-400">Manage your social media and contact links</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2 group">
            <label className="text-sm text-gray-300 flex items-center gap-2">
              <Github size={16} className="text-gray-400" />
              GitHub URL
            </label>
            <div className="relative">
              <Input
                value={socialLinks.github}
                onChange={(e) => setSocialLinks({ ...socialLinks, github: e.target.value })}
                placeholder="https://github.com/username"
                className="bg-slate-700/50 border-slate-600 text-white pl-4 pr-10 focus:border-cyan-400 transition-all"
              />
              {socialLinks.github && (
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400">
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-300 flex items-center gap-2">
              <Linkedin size={16} className="text-gray-400" />
              LinkedIn URL
            </label>
            <div className="relative">
              <Input
                value={socialLinks.linkedin}
                onChange={(e) => setSocialLinks({ ...socialLinks, linkedin: e.target.value })}
                placeholder="https://linkedin.com/in/username"
                className="bg-slate-700/50 border-slate-600 text-white pl-4 pr-10 focus:border-cyan-400 transition-all"
              />
              {socialLinks.linkedin && (
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400">
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-300 flex items-center gap-2">
              <Twitter size={16} className="text-gray-400" />
              Twitter URL
            </label>
            <div className="relative">
              <Input
                value={socialLinks.twitter}
                onChange={(e) => setSocialLinks({ ...socialLinks, twitter: e.target.value })}
                placeholder="https://twitter.com/username"
                className="bg-slate-700/50 border-slate-600 text-white pl-4 pr-10 focus:border-cyan-400 transition-all"
              />
              {socialLinks.twitter && socialLinks.twitter !== '#' && (
                <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400">
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-300 flex items-center gap-2">
              <Mail size={16} className="text-gray-400" />
              Email Address
            </label>
            <Input
              type="email"
              value={socialLinks.email}
              onChange={(e) => setSocialLinks({ ...socialLinks, email: e.target.value })}
              placeholder="your@email.com"
              className="bg-slate-700/50 border-slate-600 text-white focus:border-cyan-400 transition-all"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <Button
            onClick={handleSaveLinks}
            disabled={savingLinks}
            className={`transition-all duration-300 ${linksSaved ? 'bg-green-500 hover:bg-green-600' : 'bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600'} text-black font-medium`}
          >
            {savingLinks ? (
              <><Loader2 size={16} className="animate-spin mr-2" /> Saving...</>
            ) : linksSaved ? (
              <><CheckCircle size={16} className="mr-2" /> Saved!</>
            ) : (
              <><Save size={16} className="mr-2" /> Save Links</>
            )}
          </Button>
          {linksSaved && (
            <span className="text-green-400 text-sm animate-fade-in">Changes saved successfully</span>
          )}
        </div>
      </Card>

      {/* Section Visibility */}
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 p-6 hover:border-purple-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <Eye className="text-purple-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Section Visibility</h3>
            <p className="text-sm text-gray-400">Show or hide sections on your portfolio</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {sections.map((section, index) => (
            <div 
              key={section.key}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                sectionVisibility[section.key] 
                  ? 'bg-slate-700/30 border-slate-600/50 hover:border-purple-500/30' 
                  : 'bg-slate-800/50 border-slate-700/30 opacity-60'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg transition-all ${sectionVisibility[section.key] ? 'bg-purple-500/10' : 'bg-slate-700/50'}`}>
                  {sectionVisibility[section.key] ? <Eye size={16} className="text-purple-400" /> : <EyeOff size={16} className="text-gray-500" />}
                </div>
                <div>
                  <p className="text-white font-medium">{section.label}</p>
                  <p className="text-xs text-gray-500">{section.description}</p>
                </div>
              </div>
              <Switch
                checked={sectionVisibility[section.key]}
                onCheckedChange={(checked) => setSectionVisibility({ ...sectionVisibility, [section.key]: checked })}
                className="data-[state=checked]:bg-purple-500"
              />
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-4">
          <Button
            onClick={handleSaveVisibility}
            disabled={savingVisibility}
            className={`transition-all duration-300 ${visibilitySaved ? 'bg-green-500 hover:bg-green-600' : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'} text-white font-medium`}
          >
            {savingVisibility ? (
              <><Loader2 size={16} className="animate-spin mr-2" /> Saving...</>
            ) : visibilitySaved ? (
              <><CheckCircle size={16} className="mr-2" /> Saved!</>
            ) : (
              <><Save size={16} className="mr-2" /> Save Visibility</>
            )}
          </Button>
          {visibilitySaved && (
            <span className="text-green-400 text-sm animate-fade-in">Visibility settings saved</span>
          )}
        </div>
      </Card>

      {/* Password Change */}
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 p-6 hover:border-orange-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-orange-500/10 rounded-lg">
            <Shield className="text-orange-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Security</h3>
            <p className="text-sm text-gray-400">Change your admin password</p>
          </div>
        </div>

        {passwordError && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2 animate-shake">
            <AlertCircle className="text-red-400" size={18} />
            <p className="text-red-400 text-sm">{passwordError}</p>
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Current Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <Input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  className="bg-slate-700/50 border-slate-600 text-white pl-10 focus:border-orange-400"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">New Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <Input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="bg-slate-700/50 border-slate-600 text-white pl-10 focus:border-orange-400"
                  required
                  minLength={6}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <Input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="bg-slate-700/50 border-slate-600 text-white pl-10 focus:border-orange-400"
                  required
                />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={savingPassword}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-medium transition-all"
          >
            {savingPassword ? (
              <><Loader2 size={16} className="animate-spin mr-2" /> Updating...</>
            ) : (
              <><Shield size={16} className="mr-2" /> Update Password</>
            )}
          </Button>
        </form>
      </Card>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
        .animate-fade-in { animation: fade-in 0.4s ease-out; }
        .animate-shake { animation: shake 0.5s ease-out; }
      `}</style>
    </div>
  );
};

export default SettingsPanel;
