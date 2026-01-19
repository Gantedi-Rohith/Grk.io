import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2, Save, X, Loader2, CheckCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

const SkillsManager = () => {
  const { portfolioData, addSkill, updateSkill, deleteSkill, loading } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [newSkill, setNewSkill] = useState({ name: '', level: 50, category: 'frontend' });
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const handleAdd = async () => {
    if (!newSkill.name) {
      toast({ title: "Error", description: "Skill name is required", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      await addSkill(newSkill);
      setNewSkill({ name: '', level: 50, category: 'frontend' });
      setIsAdding(false);
      toast({ 
        title: "✓ Success", 
        description: "Skill added successfully",
        className: "bg-green-500/10 border-green-500/50"
      });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add skill", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (skillName) => {
    setSaving(true);
    try {
      await updateSkill(skillName, editingSkill);
      setEditingSkill(null);
      toast({ 
        title: "✓ Success", 
        description: "Skill updated successfully",
        className: "bg-green-500/10 border-green-500/50"
      });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update skill", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skillName) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      setDeletingId(skillName);
      try {
        await deleteSkill(skillName);
        toast({ 
          title: "✓ Deleted", 
          description: "Skill deleted successfully",
          className: "bg-green-500/10 border-green-500/50"
        });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete skill", variant: "destructive" });
      } finally {
        setDeletingId(null);
      }
    }
  };

  const categories = ['frontend', 'backend', 'design', 'tools'];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
        <Loader2 className="animate-spin text-cyan-400 mb-4" size={48} />
        <p className="text-gray-400">Loading skills...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Skills Management</h2>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-cyan-400 hover:bg-cyan-500 text-black transition-all duration-300 transform hover:scale-105"
        >
          <Plus size={18} className="mr-2" />
          Add Skill
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4 animate-slide-down">
          <div className="grid md:grid-cols-4 gap-4">
            <Input
              placeholder="Skill Name"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400 transition-all"
            />
            <Input
              type="number"
              placeholder="Level (0-100)"
              value={newSkill.level}
              onChange={(e) => setNewSkill({ ...newSkill, level: parseInt(e.target.value) || 0 })}
              className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400 transition-all"
              min="0"
              max="100"
            />
            <Select 
              value={newSkill.category}
              onValueChange={(value) => setNewSkill({ ...newSkill, category: value })}
            >
              <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex gap-2">
              <Button 
                onClick={handleAdd} 
                disabled={saving}
                className="bg-green-500 hover:bg-green-600 transition-all duration-300"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} className="mr-1" />}
                {saving ? '' : 'Save'}
              </Button>
              <Button onClick={() => setIsAdding(false)} variant="outline" className="transition-all duration-300">
                <X size={16} />
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {portfolioData.skills?.map((skill, index) => (
          <Card 
            key={skill.name} 
            className={`bg-slate-700 border-slate-600 p-4 transition-all duration-300 hover:border-cyan-400/50 ${deletingId === skill.name ? 'opacity-50 scale-95' : ''}`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {editingSkill?.name === skill.name ? (
              <div className="grid md:grid-cols-4 gap-4 animate-fade-in">
                <Input
                  value={editingSkill.name}
                  onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400 transition-all"
                />
                <Input
                  type="number"
                  value={editingSkill.level}
                  onChange={(e) => setEditingSkill({ ...editingSkill, level: parseInt(e.target.value) || 0 })}
                  className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400 transition-all"
                  min="0"
                  max="100"
                />
                <Select 
                  value={editingSkill.category}
                  onValueChange={(value) => setEditingSkill({ ...editingSkill, category: value })}
                >
                  <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleUpdate(skill.name)} 
                    disabled={saving}
                    className="bg-green-500 hover:bg-green-600 transition-all"
                  >
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} />}
                  </Button>
                  <Button onClick={() => setEditingSkill(null)} variant="outline">
                    <X size={16} />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                    <span className="text-sm text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">{skill.category}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-4">
                    <div className="flex-1 bg-slate-600 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-cyan-400 to-teal-400 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <span className="text-white font-semibold min-w-[3rem]">{skill.level}%</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    size="sm"
                    onClick={() => setEditingSkill(skill)}
                    className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 transform hover:scale-105"
                  >
                    <Edit2 size={16} />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDelete(skill.name)}
                    disabled={deletingId === skill.name}
                    className="bg-red-500 hover:bg-red-600 transition-all duration-300 transform hover:scale-105"
                  >
                    {deletingId === skill.name ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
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

export default SkillsManager;
