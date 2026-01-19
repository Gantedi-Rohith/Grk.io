import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ExperienceManager = () => {
  const { portfolioData, addExperience, updateExperience, deleteExperience } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingExp, setEditingExp] = useState(null);
  const [newExp, setNewExp] = useState({
    title: '',
    company: '',
    location: '',
    period: '',
    description: '',
    responsibilities: []
  });
  const [newResponsibility, setNewResponsibility] = useState('');

  const handleAdd = async () => {
    if (!newExp.title || !newExp.company || !newExp.period) {
      toast({ title: "Error", description: "Title, Company and Period are required", variant: "destructive" });
      return;
    }
    try {
      await addExperience(newExp);
      setNewExp({ title: '', company: '', location: '', period: '', description: '', responsibilities: [] });
      setIsAdding(false);
      toast({ title: "Success", description: "Experience added successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add experience", variant: "destructive" });
    }
  };

  const handleUpdate = async (id) => {
    try {
      await updateExperience(id, editingExp);
      setEditingExp(null);
      toast({ title: "Success", description: "Experience updated successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update experience", variant: "destructive" });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this experience?')) {
      try {
        await deleteExperience(id);
        toast({ title: "Success", description: "Experience deleted successfully" });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete experience", variant: "destructive" });
      }
    }
  };

  const addResponsibility = (isNew = true) => {
    if (!newResponsibility.trim()) return;
    if (isNew) {
      setNewExp(prev => ({
        ...prev,
        responsibilities: [...(prev.responsibilities || []), newResponsibility.trim()]
      }));
    } else {
      setEditingExp(prev => ({
        ...prev,
        responsibilities: [...(prev.responsibilities || []), newResponsibility.trim()]
      }));
    }
    setNewResponsibility('');
  };

  const removeResponsibility = (index, isNew = true) => {
    if (isNew) {
      setNewExp(prev => ({
        ...prev,
        responsibilities: prev.responsibilities.filter((_, i) => i !== index)
      }));
    } else {
      setEditingExp(prev => ({
        ...prev,
        responsibilities: prev.responsibilities.filter((_, i) => i !== index)
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Experience Management</h2>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-cyan-400 hover:bg-cyan-500 text-black"
          data-testid="add-experience-btn"
        >
          <Plus size={18} className="mr-2" />
          Add Experience
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              placeholder="Job Title *"
              value={newExp.title}
              onChange={(e) => setNewExp({ ...newExp, title: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="exp-title-input"
            />
            <Input
              placeholder="Company *"
              value={newExp.company}
              onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="exp-company-input"
            />
            <Input
              placeholder="Location"
              value={newExp.location}
              onChange={(e) => setNewExp({ ...newExp, location: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="exp-location-input"
            />
            <Input
              placeholder="Period (e.g., 2021 - Present) *"
              value={newExp.period}
              onChange={(e) => setNewExp({ ...newExp, period: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="exp-period-input"
            />
          </div>
          <Textarea
            placeholder="Description"
            value={newExp.description}
            onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
            className="bg-slate-600 text-white border-slate-500"
            rows={3}
            data-testid="exp-description-input"
          />
          <div className="space-y-2">
            <label className="text-sm text-gray-300">Responsibilities</label>
            <div className="flex gap-2">
              <Input
                placeholder="Add a responsibility"
                value={newResponsibility}
                onChange={(e) => setNewResponsibility(e.target.value)}
                className="bg-slate-600 text-white border-slate-500"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addResponsibility(true))}
              />
              <Button type="button" onClick={() => addResponsibility(true)} className="bg-cyan-400 hover:bg-cyan-500 text-black">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {newExp.responsibilities?.map((resp, idx) => (
                <span key={idx} className="bg-slate-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  {resp.substring(0, 50)}...
                  <button onClick={() => removeResponsibility(idx, true)} className="text-red-400 hover:text-red-300">
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd} className="bg-green-500 hover:bg-green-600" data-testid="save-new-exp-btn">
              <Save size={16} className="mr-1" /> Save Experience
            </Button>
            <Button onClick={() => setIsAdding(false)} variant="outline">
              <X size={16} className="mr-1" /> Cancel
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {portfolioData.experience?.map((exp) => (
          <Card key={exp.id} className="bg-slate-700 border-slate-600 p-4">
            {editingExp?.id === exp.id ? (
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    value={editingExp.title}
                    onChange={(e) => setEditingExp({ ...editingExp, title: e.target.value })}
                    className="bg-slate-600 text-white border-slate-500"
                  />
                  <Input
                    value={editingExp.company}
                    onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                    className="bg-slate-600 text-white border-slate-500"
                  />
                  <Input
                    value={editingExp.location || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, location: e.target.value })}
                    className="bg-slate-600 text-white border-slate-500"
                  />
                  <Input
                    value={editingExp.period}
                    onChange={(e) => setEditingExp({ ...editingExp, period: e.target.value })}
                    className="bg-slate-600 text-white border-slate-500"
                  />
                </div>
                <Textarea
                  value={editingExp.description}
                  onChange={(e) => setEditingExp({ ...editingExp, description: e.target.value })}
                  className="bg-slate-600 text-white border-slate-500"
                  rows={3}
                />
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Responsibilities</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a responsibility"
                      value={newResponsibility}
                      onChange={(e) => setNewResponsibility(e.target.value)}
                      className="bg-slate-600 text-white border-slate-500"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addResponsibility(false))}
                    />
                    <Button type="button" onClick={() => addResponsibility(false)} className="bg-cyan-400 hover:bg-cyan-500 text-black">
                      Add
                    </Button>
                  </div>
                  <div className="space-y-1">
                    {editingExp.responsibilities?.map((resp, idx) => (
                      <div key={idx} className="bg-slate-600 text-white px-3 py-2 rounded text-sm flex items-center justify-between">
                        <span>{resp}</span>
                        <button onClick={() => removeResponsibility(idx, false)} className="text-red-400 hover:text-red-300 ml-2">
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdate(exp.id)} className="bg-green-500 hover:bg-green-600">
                    <Save size={16} className="mr-1" /> Save
                  </Button>
                  <Button onClick={() => setEditingExp(null)} variant="outline">
                    <X size={16} className="mr-1" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
                  <p className="text-cyan-400">{exp.company}</p>
                  <p className="text-gray-400 text-sm">{exp.location} | {exp.period}</p>
                  <p className="text-gray-300 mt-2">{exp.description}</p>
                  {exp.responsibilities?.length > 0 && (
                    <ul className="mt-2 text-gray-400 text-sm list-disc list-inside">
                      {exp.responsibilities.slice(0, 2).map((r, i) => (
                        <li key={i}>{r.substring(0, 80)}...</li>
                      ))}
                      {exp.responsibilities.length > 2 && (
                        <li className="text-cyan-400">+{exp.responsibilities.length - 2} more</li>
                      )}
                    </ul>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setEditingExp(exp)} className="bg-blue-500 hover:bg-blue-600" data-testid={`edit-exp-${exp.id}`}>
                    <Edit2 size={16} />
                  </Button>
                  <Button size="sm" onClick={() => handleDelete(exp.id)} className="bg-red-500 hover:bg-red-600" data-testid={`delete-exp-${exp.id}`}>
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

export default ExperienceManager;
