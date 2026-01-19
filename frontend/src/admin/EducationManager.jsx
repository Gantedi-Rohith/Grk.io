import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2, Save, X, Loader2, CheckCircle, GraduationCap, School, Book, Award, Medal } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const logoComponents = { GraduationCap, School, Book, Award, Certificate: Medal };
const logos = Object.keys(logoComponents);

const EducationManager = () => {
  const { portfolioData, addEducation, updateEducation, deleteEducation, loading } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingEdu, setEditingEdu] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [newEdu, setNewEdu] = useState({ degree: '', institution: '', period: '', logo: 'GraduationCap' });

  const handleAdd = async () => {
    if (!newEdu.degree || !newEdu.institution || !newEdu.period) {
      toast({ title: "Error", description: "All fields are required", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      await addEducation(newEdu);
      setNewEdu({ degree: '', institution: '', period: '', logo: 'GraduationCap' });
      setIsAdding(false);
      toast({ title: "✓ Success", description: "Education added successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add education", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (id) => {
    setSaving(true);
    try {
      await updateEducation(id, editingEdu);
      setEditingEdu(null);
      toast({ title: "✓ Success", description: "Education updated successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update education", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this education entry?')) {
      setDeletingId(id);
      try {
        await deleteEducation(id);
        toast({ title: "✓ Deleted", description: "Education deleted successfully" });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
      } finally {
        setDeletingId(null);
      }
    }
  };

  const renderLogo = (logoName) => {
    const LogoComponent = logoComponents[logoName] || GraduationCap;
    return <LogoComponent className="text-cyan-400" size={24} />;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Loader2 className="animate-spin text-cyan-400 mb-4" size={48} />
        <p className="text-gray-400">Loading education...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Education Management</h2>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-cyan-400 hover:bg-cyan-500 text-black transition-all transform hover:scale-105">
          <Plus size={18} className="mr-2" /> Add Education
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4 space-y-4 animate-slide-down">
          <div className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Degree / Certificate *" value={newEdu.degree} onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" />
            <Input placeholder="Institution *" value={newEdu.institution} onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" />
            <Input placeholder="Period (e.g., 2017 - 2021) *" value={newEdu.period} onChange={(e) => setNewEdu({ ...newEdu, period: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" />
            <Select value={newEdu.logo} onValueChange={(value) => setNewEdu({ ...newEdu, logo: value })}>
              <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                <SelectValue placeholder="Select icon" />
              </SelectTrigger>
              <SelectContent>
                {logos.map(logo => (
                  <SelectItem key={logo} value={logo}>
                    <span className="flex items-center gap-2">{renderLogo(logo)} {logo}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd} disabled={saving} className="bg-green-500 hover:bg-green-600 transition-all">
              {saving ? <Loader2 size={16} className="animate-spin mr-1" /> : <Save size={16} className="mr-1" />} {saving ? 'Saving...' : 'Save'}
            </Button>
            <Button onClick={() => setIsAdding(false)} variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {portfolioData.education?.map((edu, index) => (
          <Card key={edu.id} className={`bg-slate-700 border-slate-600 p-4 transition-all duration-300 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/10 ${deletingId === edu.id ? 'opacity-50 scale-95' : ''}`} style={{ animationDelay: `${index * 50}ms` }}>
            {editingEdu?.id === edu.id ? (
              <div className="space-y-4 animate-fade-in">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input value={editingEdu.degree} onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })} className="bg-slate-600 text-white border-slate-500" placeholder="Degree" />
                  <Input value={editingEdu.institution} onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })} className="bg-slate-600 text-white border-slate-500" placeholder="Institution" />
                  <Input value={editingEdu.period} onChange={(e) => setEditingEdu({ ...editingEdu, period: e.target.value })} className="bg-slate-600 text-white border-slate-500" placeholder="Period" />
                  <Select value={editingEdu.logo || 'GraduationCap'} onValueChange={(value) => setEditingEdu({ ...editingEdu, logo: value })}>
                    <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {logos.map(logo => (
                        <SelectItem key={logo} value={logo}>
                          <span className="flex items-center gap-2">{renderLogo(logo)} {logo}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdate(edu.id)} disabled={saving} className="bg-green-500 hover:bg-green-600">
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} className="mr-1" />} Save
                  </Button>
                  <Button onClick={() => setEditingEdu(null)} variant="outline"><X size={16} /> Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-cyan-400/10 rounded-lg transition-all duration-300 hover:bg-cyan-400/20">
                    {renderLogo(edu.logo)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                    <p className="text-cyan-400">{edu.institution}</p>
                    <p className="text-gray-400 text-sm">{edu.period}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setEditingEdu(edu)} className="bg-blue-500 hover:bg-blue-600 transition-all transform hover:scale-105"><Edit2 size={16} /></Button>
                  <Button size="sm" onClick={() => handleDelete(edu.id)} disabled={deletingId === edu.id} className="bg-red-500 hover:bg-red-600 transition-all transform hover:scale-105">
                    {deletingId === edu.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      <style jsx>{`
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slide-down { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-slide-up { animation: slide-up 0.4s ease-out; }
        .animate-slide-down { animation: slide-down 0.3s ease-out; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default EducationManager;
