import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

const SkillsManager = () => {
  const { portfolioData, addSkill, updateSkill, deleteSkill } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [newSkill, setNewSkill] = useState({ name: '', level: 50, category: 'frontend' });

  const handleAdd = async () => {
    if (!newSkill.name) {
      toast({ title: "Error", description: "Skill name is required", variant: "destructive" });
      return;
    }
    try {
      await addSkill(newSkill);
      setNewSkill({ name: '', level: 50, category: 'frontend' });
      setIsAdding(false);
      toast({ title: "Success", description: "Skill added successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add skill", variant: "destructive" });
    }
  };

  const handleUpdate = async (skillName) => {
    try {
      await updateSkill(skillName, editingSkill);
      setEditingSkill(null);
      toast({ title: "Success", description: "Skill updated successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update skill", variant: "destructive" });
    }
  };

  const handleDelete = async (skillName) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        await deleteSkill(skillName);
        toast({ title: "Success", description: "Skill deleted successfully" });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete skill", variant: "destructive" });
      }
    }
  };

  const categories = ['frontend', 'backend', 'design', 'tools'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Skills Management</h2>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-cyan-400 hover:bg-cyan-500 text-black"
        >
          <Plus size={18} className="mr-2" />
          Add Skill
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4">
          <div className="grid md:grid-cols-4 gap-4">
            <Input
              placeholder="Skill Name"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
            />
            <Input
              type="number"
              placeholder="Level (0-100)"
              value={newSkill.level}
              onChange={(e) => setNewSkill({ ...newSkill, level: parseInt(e.target.value) })}
              className="bg-slate-600 text-white border-slate-500"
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
              <Button onClick={handleAdd} className="bg-green-500 hover:bg-green-600">
                <Save size={16} className="mr-1" /> Save
              </Button>
              <Button onClick={() => setIsAdding(false)} variant="outline">
                <X size={16} />
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {portfolioData.skills.map((skill) => (
          <Card key={skill.name} className="bg-slate-700 border-slate-600 p-4">
            {editingSkill?.name === skill.name ? (
              <div className="grid md:grid-cols-4 gap-4">
                <Input
                  value={editingSkill.name}
                  onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  className="bg-slate-600 text-white border-slate-500"
                />
                <Input
                  type="number"
                  value={editingSkill.level}
                  onChange={(e) => setEditingSkill({ ...editingSkill, level: parseInt(e.target.value) })}
                  className="bg-slate-600 text-white border-slate-500"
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
                  <Button onClick={() => handleUpdate(skill.name)} className="bg-green-500 hover:bg-green-600">
                    <Save size={16} />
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
                    <div className="flex-1 bg-slate-600 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-cyan-400 to-teal-400 h-2 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <span className="text-white font-semibold">{skill.level}%</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    size="sm"
                    onClick={() => setEditingSkill(skill)}
                    className="bg-blue-500 hover:bg-blue-600"
                  >
                    <Edit2 size={16} />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDelete(skill.name)}
                    className="bg-red-500 hover:bg-red-600"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SkillsManager;
