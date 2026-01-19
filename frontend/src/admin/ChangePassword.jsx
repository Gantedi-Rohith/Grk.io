import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Lock, Save, AlertCircle, CheckCircle, Loader2, ShieldCheck } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ChangePassword = () => {
  const { changePassword } = useAuth();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (formData.newPassword !== formData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (formData.newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }

    setSaving(true);
    try {
      const result = await changePassword(formData.currentPassword, formData.newPassword);
      
      if (result) {
        setSuccess(true);
        toast({
          title: "✓ Password Changed",
          description: "Your password has been updated successfully"
        });
        setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError('Current password is incorrect');
        toast({
          title: "Error",
          description: "Current password is incorrect",
          variant: "destructive"
        });
      }
    } catch (err) {
      setError('Failed to change password. Please try again.');
      toast({
        title: "Error",
        description: "Server error occurred",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl animate-slide-up">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <ShieldCheck className="text-cyan-400" />
        Change Password
      </h2>
      
      <Card className="bg-slate-700 border-slate-600 p-6 transition-all duration-300 hover:border-cyan-400/30">
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2 animate-shake">
            <AlertCircle className="text-red-500" size={20} />
            <p className="text-red-500 text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="text-green-500" size={20} />
            <p className="text-green-500 text-sm">Password changed successfully!</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="transform transition-all duration-300 hover:scale-[1.01]">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Current Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="password"
                value={formData.currentPassword}
                onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                className="pl-10 bg-slate-600 border-slate-500 text-white focus:border-cyan-400 transition-all"
                required
              />
            </div>
          </div>

          <div className="transform transition-all duration-300 hover:scale-[1.01]">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              New Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="password"
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                className="pl-10 bg-slate-600 border-slate-500 text-white focus:border-cyan-400 transition-all"
                required
                minLength={6}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">Must be at least 6 characters</p>
          </div>

          <div className="transform transition-all duration-300 hover:scale-[1.01]">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <CheckCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="pl-10 bg-slate-600 border-slate-500 text-white focus:border-cyan-400 transition-all"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={saving}
            className={`bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 text-black font-semibold transition-all duration-300 transform hover:scale-105 ${success ? 'from-green-400 to-emerald-400' : ''}`}
          >
            {saving ? (
              <>
                <Loader2 className="animate-spin mr-2" size={18} />
                Updating...
              </>
            ) : success ? (
              <>
                <CheckCircle className="mr-2" size={18} />
                Updated!
              </>
            ) : (
              <>
                <Save size={18} className="mr-2" />
                Update Password
              </>
            )}
          </Button>
        </form>
      </Card>

      <style jsx>{`
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); } 20%, 40%, 60%, 80% { transform: translateX(5px); } }
        .animate-slide-up { animation: slide-up 0.4s ease-out; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-shake { animation: shake 0.5s ease-out; }
      `}</style>
    </div>
  );
};

export default ChangePassword;
