import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Save, Loader2 } from 'lucide-react';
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
      toast({
        title: "Profile Updated",
        description: "Your personal information has been saved successfully."
      });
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
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-cyan-400" size={32} />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-testid="personal-info-form">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
          <Input
            name="name"
            value={formData.name || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
            required
            data-testid="personal-name-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
          <Input
            name="title"
            value={formData.title || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
            required
            data-testid="personal-title-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Tagline</label>
          <Input
            name="tagline"
            value={formData.tagline || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
            data-testid="personal-tagline-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
          <Input
            name="email"
            type="email"
            value={formData.email || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
            required
            data-testid="personal-email-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
          <Input
            name="phone"
            value={formData.phone || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
            required
            data-testid="personal-phone-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
          <Input
            name="location"
            value={formData.location || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
            required
            data-testid="personal-location-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Birthday</label>
          <Input
            name="birthday"
            value={formData.birthday || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Age</label>
          <Input
            name="age"
            type="number"
            value={formData.age || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Degree</label>
          <Input
            name="degree"
            value={formData.degree || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Resume URL</label>
          <Input
            name="resumeUrl"
            value={formData.resumeUrl || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
        <Textarea
          name="bio"
          value={formData.bio || ''}
          onChange={handleChange}
          rows={5}
          className="bg-slate-700 border-slate-600 text-white"
          required
          data-testid="personal-bio-input"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">GitHub URL</label>
          <Input
            name="social.github"
            value={formData.social?.github || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">LinkedIn URL</label>
          <Input
            name="social.linkedin"
            value={formData.social?.linkedin || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Twitter URL</label>
          <Input
            name="social.twitter"
            value={formData.social?.twitter || ''}
            onChange={handleChange}
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={saving}
        className="bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 text-black font-semibold"
        data-testid="save-personal-info-btn"
      >
        {saving ? (
          <Loader2 className="animate-spin mr-2" size={18} />
        ) : (
          <Save size={18} className="mr-2" />
        )}
        {saving ? 'Saving...' : 'Save Changes'}
      </Button>
    </form>
  );
};

export default PersonalInfoForm;
