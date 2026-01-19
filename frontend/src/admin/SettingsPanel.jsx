import React, { useState, useEffect, useRef } from 'react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/use-toast';
import { 
  Github, Linkedin, Mail, Twitter, Save, Loader2, CheckCircle, Eye, EyeOff,
  Link2, Shield, Lock, AlertCircle, Palette, Upload, FileText, Globe,
  Settings2, Sun, Moon, Type, Image, ExternalLink, Download, Trash2
} from 'lucide-react';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const SettingsPanel = () => {
  const { changePassword } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef(null);
  
  // Config state
  const [config, setConfig] = useState({
    theme: { accentColor: 'cyan', darkMode: true },
    siteSettings: { siteTitle: '', siteDescription: '', favicon: '', ogImage: '' },
    sectionVisibility: {
      about: true, skills: true, experience: true, projects: true, services: true, education: true, contact: true
    },
    socialLinks: { github: '', linkedin: '', twitter: '', email: '' }
  });
  
  const [loading, setLoading] = useState(true);
  const [savingTheme, setSavingTheme] = useState(false);
  const [savingLinks, setSavingLinks] = useState(false);
  const [savingVisibility, setSavingVisibility] = useState(false);
  const [savingSite, setSavingSite] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [resumeUrl, setResumeUrl] = useState('');
  
  // Password state
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Theme colors
  const accentColors = [
    { name: 'cyan', color: '#06b6d4', gradient: 'from-cyan-400 to-teal-400' },
    { name: 'purple', color: '#a855f7', gradient: 'from-purple-400 to-pink-400' },
    { name: 'green', color: '#22c55e', gradient: 'from-green-400 to-emerald-400' },
    { name: 'orange', color: '#f97316', gradient: 'from-orange-400 to-amber-400' },
    { name: 'blue', color: '#3b82f6', gradient: 'from-blue-400 to-indigo-400' },
    { name: 'rose', color: '#f43f5e', gradient: 'from-rose-400 to-red-400' },
  ];

  const sections = [
    { key: 'about', label: 'About', icon: '👤' },
    { key: 'skills', label: 'Skills', icon: '💻' },
    { key: 'experience', label: 'Experience', icon: '💼' },
    { key: 'projects', label: 'Projects', icon: '🚀' },
    { key: 'services', label: 'Services', icon: '⚡' },
    { key: 'education', label: 'Education', icon: '🎓' },
    { key: 'contact', label: 'Contact', icon: '📧' },
  ];

  // Fetch config on mount
  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const [configRes, portfolioRes] = await Promise.all([
        fetch(`${API_URL}/api/config`),
        fetch(`${API_URL}/api/portfolio`)
      ]);
      const configData = await configRes.json();
      const portfolioData = await portfolioRes.json();
      
      setConfig(prev => ({
        ...prev,
        ...configData,
        socialLinks: {
          github: portfolioData.personalInfo?.social?.github || '',
          linkedin: portfolioData.personalInfo?.social?.linkedin || '',
          twitter: portfolioData.personalInfo?.social?.twitter || '',
          email: portfolioData.personalInfo?.email || ''
        }
      }));
      setResumeUrl(portfolioData.personalInfo?.resumeUrl || '');
    } catch (err) {
      console.error('Failed to fetch config:', err);
    } finally {
      setLoading(false);
    }
  };

  // Save functions
  const saveTheme = async () => {
    setSavingTheme(true);
    try {
      await fetch(`${API_URL}/api/config/theme`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config.theme)
      });
      toast({ title: '✓ Theme Saved', description: 'Your theme settings have been updated' });
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to save theme', variant: 'destructive' });
    } finally {
      setSavingTheme(false);
    }
  };

  const saveSocialLinks = async () => {
    setSavingLinks(true);
    try {
      // Update both config and portfolio
      await Promise.all([
        fetch(`${API_URL}/api/config/social`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(config.socialLinks)
        }),
        fetch(`${API_URL}/api/portfolio/personal-info`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: config.socialLinks.email,
            social: {
              github: config.socialLinks.github,
              linkedin: config.socialLinks.linkedin,
              twitter: config.socialLinks.twitter
            }
          })
        })
      ]);
      toast({ title: '✓ Links Saved', description: 'Your social links have been updated' });
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to save links', variant: 'destructive' });
    } finally {
      setSavingLinks(false);
    }
  };

  const saveVisibility = async () => {
    setSavingVisibility(true);
    try {
      await fetch(`${API_URL}/api/config/visibility`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config.sectionVisibility)
      });
      toast({ title: '✓ Visibility Saved', description: 'Section visibility settings updated' });
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to save visibility', variant: 'destructive' });
    } finally {
      setSavingVisibility(false);
    }
  };

  const saveSiteSettings = async () => {
    setSavingSite(true);
    try {
      await fetch(`${API_URL}/api/config/site`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config.siteSettings)
      });
      toast({ title: '✓ Site Settings Saved', description: 'Site settings have been updated' });
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to save settings', variant: 'destructive' });
    } finally {
      setSavingSite(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploadingResume(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await fetch(`${API_URL}/api/upload/resume`, {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        setResumeUrl(data.url);
        toast({ title: '✓ Resume Uploaded', description: 'Your resume has been uploaded successfully' });
      }
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to upload resume', variant: 'destructive' });
    } finally {
      setUploadingResume(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Passwords do not match');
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
        toast({ title: '✓ Password Changed', description: 'Your password has been updated' });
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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="animate-spin text-cyan-400" size={48} />
      </div>
    );
  }

  const selectedAccent = accentColors.find(c => c.name === config.theme.accentColor) || accentColors[0];

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Theme Customization */}
      <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border-slate-700/50 p-6 hover:border-slate-600 transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className={`p-2.5 rounded-xl bg-gradient-to-br ${selectedAccent.gradient}`}>
            <Palette className="text-black" size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Theme Customization</h3>
            <p className="text-sm text-gray-400">Personalize your portfolio appearance</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm text-gray-300 mb-3 block">Accent Color</label>
            <div className="flex flex-wrap gap-3">
              {accentColors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setConfig(prev => ({ ...prev, theme: { ...prev.theme, accentColor: color.name } }))}
                  className={`group relative w-14 h-14 rounded-xl transition-all duration-300 ${
                    config.theme.accentColor === color.name 
                      ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110' 
                      : 'hover:scale-105'
                  }`}
                  style={{ background: `linear-gradient(135deg, ${color.color}, ${color.color}88)` }}
                >
                  {config.theme.accentColor === color.name && (
                    <CheckCircle className="absolute inset-0 m-auto text-white" size={24} />
                  )}
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-400 capitalize opacity-0 group-hover:opacity-100 transition-opacity">
                    {color.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl">
            <div className="flex items-center gap-3">
              {config.theme.darkMode ? <Moon className="text-purple-400" size={20} /> : <Sun className="text-yellow-400" size={20} />}
              <div>
                <p className="text-white font-medium">Dark Mode</p>
                <p className="text-xs text-gray-500">Toggle dark/light theme</p>
              </div>
            </div>
            <Switch
              checked={config.theme.darkMode}
              onCheckedChange={(checked) => setConfig(prev => ({ ...prev, theme: { ...prev.theme, darkMode: checked } }))}
            />
          </div>

          <Button onClick={saveTheme} disabled={savingTheme} className={`bg-gradient-to-r ${selectedAccent.gradient} text-black font-medium hover:opacity-90`}>
            {savingTheme ? <Loader2 size={16} className="animate-spin mr-2" /> : <Save size={16} className="mr-2" />}
            {savingTheme ? 'Saving...' : 'Save Theme'}
          </Button>
        </div>
      </Card>

      {/* Social Links */}
      <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border-slate-700/50 p-6 hover:border-slate-600 transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
            <Link2 className="text-white" size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Social Links</h3>
            <p className="text-sm text-gray-400">Connect your social profiles</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { key: 'github', icon: Github, label: 'GitHub', placeholder: 'https://github.com/username' },
            { key: 'linkedin', icon: Linkedin, label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
            { key: 'twitter', icon: Twitter, label: 'Twitter', placeholder: 'https://twitter.com/username' },
            { key: 'email', icon: Mail, label: 'Email', placeholder: 'your@email.com' },
          ].map(({ key, icon: Icon, label, placeholder }) => (
            <div key={key} className="space-y-2">
              <label className="text-sm text-gray-300 flex items-center gap-2">
                <Icon size={14} /> {label}
              </label>
              <div className="relative">
                <Input
                  value={config.socialLinks[key] || ''}
                  onChange={(e) => setConfig(prev => ({ ...prev, socialLinks: { ...prev.socialLinks, [key]: e.target.value } }))}
                  placeholder={placeholder}
                  className="bg-slate-700/50 border-slate-600 text-white pr-10 focus:border-cyan-400"
                />
                {config.socialLinks[key] && key !== 'email' && (
                  <a href={config.socialLinks[key]} target="_blank" rel="noopener noreferrer" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400">
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <Button onClick={saveSocialLinks} disabled={savingLinks} className="mt-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium hover:opacity-90">
          {savingLinks ? <Loader2 size={16} className="animate-spin mr-2" /> : <Save size={16} className="mr-2" />}
          {savingLinks ? 'Saving...' : 'Save Links'}
        </Button>
      </Card>

      {/* Section Visibility */}
      <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border-slate-700/50 p-6 hover:border-slate-600 transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
            <Eye className="text-white" size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Section Visibility</h3>
            <p className="text-sm text-gray-400">Show or hide portfolio sections</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sections.map((section) => (
            <div
              key={section.key}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                config.sectionVisibility[section.key]
                  ? 'bg-slate-700/40 border-slate-600/50'
                  : 'bg-slate-800/40 border-slate-700/30 opacity-60'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{section.icon}</span>
                <span className="text-white font-medium text-sm">{section.label}</span>
              </div>
              <Switch
                checked={config.sectionVisibility[section.key]}
                onCheckedChange={(checked) => setConfig(prev => ({
                  ...prev,
                  sectionVisibility: { ...prev.sectionVisibility, [section.key]: checked }
                }))}
                className="data-[state=checked]:bg-purple-500"
              />
            </div>
          ))}
        </div>

        <Button onClick={saveVisibility} disabled={savingVisibility} className="mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:opacity-90">
          {savingVisibility ? <Loader2 size={16} className="animate-spin mr-2" /> : <Save size={16} className="mr-2" />}
          {savingVisibility ? 'Saving...' : 'Save Visibility'}
        </Button>
      </Card>

      {/* Resume Upload */}
      <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border-slate-700/50 p-6 hover:border-slate-600 transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500">
            <FileText className="text-white" size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Resume</h3>
            <p className="text-sm text-gray-400">Upload your resume (PDF or Word)</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleResumeUpload}
            accept=".pdf,.doc,.docx"
            className="hidden"
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploadingResume}
            variant="outline"
            className="border-green-500/50 text-green-400 hover:bg-green-500/10"
          >
            {uploadingResume ? <Loader2 size={16} className="animate-spin mr-2" /> : <Upload size={16} className="mr-2" />}
            {uploadingResume ? 'Uploading...' : 'Upload Resume'}
          </Button>
          
          {resumeUrl && (
            <a
              href={`${API_URL}${resumeUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 rounded-lg text-cyan-400 hover:bg-slate-700 transition-all"
            >
              <Download size={16} />
              <span className="text-sm">Download Current Resume</span>
            </a>
          )}
        </div>
      </Card>

      {/* Site Settings */}
      <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border-slate-700/50 p-6 hover:border-slate-600 transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500">
            <Globe className="text-white" size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Site Settings</h3>
            <p className="text-sm text-gray-400">Configure SEO and metadata</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm text-gray-300 flex items-center gap-2">
              <Type size={14} /> Site Title
            </label>
            <Input
              value={config.siteSettings.siteTitle || ''}
              onChange={(e) => setConfig(prev => ({ ...prev, siteSettings: { ...prev.siteSettings, siteTitle: e.target.value } }))}
              placeholder="My Portfolio"
              className="bg-slate-700/50 border-slate-600 text-white focus:border-amber-400"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-300 flex items-center gap-2">
              <Image size={14} /> OG Image URL
            </label>
            <Input
              value={config.siteSettings.ogImage || ''}
              onChange={(e) => setConfig(prev => ({ ...prev, siteSettings: { ...prev.siteSettings, ogImage: e.target.value } }))}
              placeholder="https://example.com/og-image.jpg"
              className="bg-slate-700/50 border-slate-600 text-white focus:border-amber-400"
            />
          </div>
          <div className="sm:col-span-2 space-y-2">
            <label className="text-sm text-gray-300">Site Description</label>
            <Input
              value={config.siteSettings.siteDescription || ''}
              onChange={(e) => setConfig(prev => ({ ...prev, siteSettings: { ...prev.siteSettings, siteDescription: e.target.value } }))}
              placeholder="A brief description of your portfolio for search engines"
              className="bg-slate-700/50 border-slate-600 text-white focus:border-amber-400"
            />
          </div>
        </div>

        <Button onClick={saveSiteSettings} disabled={savingSite} className="mt-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-medium hover:opacity-90">
          {savingSite ? <Loader2 size={16} className="animate-spin mr-2" /> : <Save size={16} className="mr-2" />}
          {savingSite ? 'Saving...' : 'Save Settings'}
        </Button>
      </Card>

      {/* Security */}
      <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 border-slate-700/50 p-6 hover:border-slate-600 transition-all">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-500 to-rose-500">
            <Shield className="text-white" size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Security</h3>
            <p className="text-sm text-gray-400">Change your admin password</p>
          </div>
        </div>

        {passwordError && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2">
            <AlertCircle className="text-red-400" size={18} />
            <p className="text-red-400 text-sm">{passwordError}</p>
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Current Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <Input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                  className="bg-slate-700/50 border-slate-600 text-white pl-9 focus:border-red-400"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">New Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <Input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                  className="bg-slate-700/50 border-slate-600 text-white pl-9 focus:border-red-400"
                  required
                  minLength={6}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <Input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  className="bg-slate-700/50 border-slate-600 text-white pl-9 focus:border-red-400"
                  required
                />
              </div>
            </div>
          </div>
          <Button type="submit" disabled={savingPassword} className="bg-gradient-to-r from-red-500 to-rose-500 text-white font-medium hover:opacity-90">
            {savingPassword ? <Loader2 size={16} className="animate-spin mr-2" /> : <Shield size={16} className="mr-2" />}
            {savingPassword ? 'Updating...' : 'Update Password'}
          </Button>
        </form>
      </Card>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.4s ease-out; }
      `}</style>
    </div>
  );
};

export default SettingsPanel;
