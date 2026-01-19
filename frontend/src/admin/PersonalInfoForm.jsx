import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Save, Loader2, CheckCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const PersonalInfoForm = () => {
  const { portfolioData, updatePersonalInfo, loading } = usePortfolio();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    tagline: '',
    email: '',
    phone: '',
    location: '',
    birthday: '',
    age: '',
    degree: '',
    bio: '',
    resumeUrl: '',
    social: { github: '', linkedin: '', twitter: '' }
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (portfolioData.personalInfo) {
      setFormData({
        ...portfolioData.personalInfo,
        social: portfolioData.personalInfo.social || { github: '', linkedin: '', twitter: '' }
      });
    }
  }, [portfolioData.personalInfo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSaved(false);
    if (name.startsWith('social.')) {
      const socialKey = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        social: { ...prev.social, [socialKey]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updatePersonalInfo(formData);
      setSaved(true);
      toast({
        title: "✓ Profile Updated",
        description: "Your personal information has been saved successfully."
      });
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
        <Loader2 className="animate-spin text-cyan-400 mb-4" size={48} />
        <p className="text-gray-400">Loading profile data...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up" data-testid="personal-info-form">
      <div className="grid md:grid-cols-2 gap-6">
        {[
          { name: 'name', label: 'Full Name', type: 'text', required: true },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'tagline', label: 'Tagline', type: 'text' },
          { name: 'email', label: 'Email', type: 'email', required: true },
          { name: 'phone', label: 'Phone', type: 'text', required: true },
          { name: 'location', label: 'Location', type: 'text', required: true },
          { name: 'birthday', label: 'Birthday', type: 'text' },
          { name: 'age', label: 'Age', type: 'number' },
          { name: 'degree', label: 'Degree', type: 'text' },
          { name: 'resumeUrl', label: 'Resume URL', type: 'text' },
        ].map((field, index) => (
          <div 
            key={field.name} 
            className="transform transition-all duration-300 hover:scale-[1.02]"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
            <Input
              name={field.name}
              type={field.type}
              value={formData[field.name] || ''}
              onChange={handleChange}
              className="bg-slate-700 border-slate-600 text-white focus:border-cyan-400 focus:ring-cyan-400/20 transition-all duration-300"
              required={field.required}
              data-testid={`personal-${field.name}-input`}
            />
          </div>
        ))}
      </div>

      <div className="transform transition-all duration-300 hover:scale-[1.01]">
        <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
        <Textarea
          name="bio"
          value={formData.bio || ''}
          onChange={handleChange}
          rows={5}
          className="bg-slate-700 border-slate-600 text-white focus:border-cyan-400 focus:ring-cyan-400/20 transition-all duration-300"
          required
          data-testid="personal-bio-input"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {['github', 'linkedin', 'twitter'].map((social, index) => (
          <div 
            key={social} 
            className="transform transition-all duration-300 hover:scale-[1.02]"
            style={{ animationDelay: `${(index + 10) * 50}ms` }}
          >
            <label className="block text-sm font-medium text-gray-300 mb-2 capitalize">{social} URL</label>
            <Input
              name={`social.${social}`}
              value={formData.social?.[social] || ''}
              onChange={handleChange}
              className="bg-slate-700 border-slate-600 text-white focus:border-cyan-400 focus:ring-cyan-400/20 transition-all duration-300"
            />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Button
          type="submit"
          disabled={saving}
          className={`relative bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 text-black font-semibold transition-all duration-300 transform hover:scale-105 ${saved ? 'from-green-400 to-emerald-400' : ''}`}
          data-testid="save-personal-info-btn"
        >
          {saving ? (
            <>
              <Loader2 className="animate-spin mr-2" size={18} />
              Saving...
            </>
          ) : saved ? (
            <>
              <CheckCircle className="mr-2" size={18} />
              Saved!
            </>
          ) : (
            <>
              <Save size={18} className="mr-2" />
              Save Changes
            </>
          )}
        </Button>
        {saved && (
          <span className="text-green-400 text-sm animate-fade-in flex items-center gap-1">
            <CheckCircle size={16} /> Changes saved successfully
          </span>
        )}
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.4s ease-out; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </form>
  );
};

export default PersonalInfoForm;
