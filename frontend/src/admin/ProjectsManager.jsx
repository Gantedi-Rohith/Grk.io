import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2, Save, X, Loader2, CheckCircle, ExternalLink } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ProjectsManager = () => {
  const { portfolioData, addProject, updateProject, deleteProject, loading } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [newProject, setNewProject] = useState({ name: '', description: '', technologies: [], image: '', link: '' });
  const [newTech, setNewTech] = useState('');

  const handleAdd = async () => {
    if (!newProject.name || !newProject.description) {
      toast({ title: "Error", description: "Name and Description are required", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      await addProject(newProject);
      setNewProject({ name: '', description: '', technologies: [], image: '', link: '' });
      setIsAdding(false);
      toast({ title: "✓ Success", description: "Project added successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add project", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (id) => {
    setSaving(true);
    try {
      await updateProject(id, editingProject);
      setEditingProject(null);
      toast({ title: "✓ Success", description: "Project updated successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update project", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this project?')) {
      setDeletingId(id);
      try {
        await deleteProject(id);
        toast({ title: "✓ Deleted", description: "Project deleted successfully" });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
      } finally {
        setDeletingId(null);
      }
    }
  };

  const addTech = (isNew = true) => {
    if (!newTech.trim()) return;
    if (isNew) {
      setNewProject(prev => ({ ...prev, technologies: [...(prev.technologies || []), newTech.trim()] }));
    } else {
      setEditingProject(prev => ({ ...prev, technologies: [...(prev.technologies || []), newTech.trim()] }));
    }
    setNewTech('');
  };

  const removeTech = (index, isNew = true) => {
    if (isNew) {
      setNewProject(prev => ({ ...prev, technologies: prev.technologies.filter((_, i) => i !== index) }));
    } else {
      setEditingProject(prev => ({ ...prev, technologies: prev.technologies.filter((_, i) => i !== index) }));
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Loader2 className="animate-spin text-cyan-400 mb-4" size={48} />
        <p className="text-gray-400">Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Projects Management</h2>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-cyan-400 hover:bg-cyan-500 text-black transition-all transform hover:scale-105">
          <Plus size={18} className="mr-2" /> Add Project
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4 space-y-4 animate-slide-down">
          <div className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Project Name *" value={newProject.name} onChange={(e) => setNewProject({ ...newProject, name: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" />
            <Input placeholder="Project Link" value={newProject.link} onChange={(e) => setNewProject({ ...newProject, link: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" />
          </div>
          <Input placeholder="Image URL" value={newProject.image} onChange={(e) => setNewProject({ ...newProject, image: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" />
          <Textarea placeholder="Description *" value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" rows={3} />
          <div className="space-y-2">
            <label className="text-sm text-gray-300">Technologies</label>
            <div className="flex gap-2">
              <Input placeholder="Add technology" value={newTech} onChange={(e) => setNewTech(e.target.value)} className="bg-slate-600 text-white border-slate-500" onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTech(true))} />
              <Button type="button" onClick={() => addTech(true)} className="bg-cyan-400 hover:bg-cyan-500 text-black">Add</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {newProject.technologies?.map((tech, idx) => (
                <span key={idx} className="bg-cyan-400/20 text-cyan-400 px-3 py-1 rounded-full text-sm flex items-center gap-2 animate-scale-in">
                  {tech}
                  <button onClick={() => removeTech(idx, true)} className="text-red-400 hover:text-red-300"><X size={14} /></button>
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd} disabled={saving} className="bg-green-500 hover:bg-green-600 transition-all">
              {saving ? <Loader2 size={16} className="animate-spin mr-1" /> : <Save size={16} className="mr-1" />} {saving ? 'Saving...' : 'Save'}
            </Button>
            <Button onClick={() => setIsAdding(false)} variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
          </div>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {portfolioData.projects?.map((project, index) => (
          <Card key={project.id} className={`bg-slate-700 border-slate-600 p-4 transition-all duration-300 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/10 ${deletingId === project.id ? 'opacity-50 scale-95' : ''}`} style={{ animationDelay: `${index * 50}ms` }}>
            {editingProject?.id === project.id ? (
              <div className="space-y-4 animate-fade-in">
                <Input value={editingProject.name} onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })} className="bg-slate-600 text-white border-slate-500" placeholder="Project Name" />
                <Input value={editingProject.link || ''} onChange={(e) => setEditingProject({ ...editingProject, link: e.target.value })} className="bg-slate-600 text-white border-slate-500" placeholder="Project Link" />
                <Input value={editingProject.image || ''} onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })} className="bg-slate-600 text-white border-slate-500" placeholder="Image URL" />
                <Textarea value={editingProject.description} onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })} className="bg-slate-600 text-white border-slate-500" rows={3} />
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input placeholder="Add technology" value={newTech} onChange={(e) => setNewTech(e.target.value)} className="bg-slate-600 text-white border-slate-500" onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTech(false))} />
                    <Button type="button" onClick={() => addTech(false)} className="bg-cyan-400 hover:bg-cyan-500 text-black">Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {editingProject.technologies?.map((tech, idx) => (
                      <span key={idx} className="bg-cyan-400/20 text-cyan-400 px-2 py-1 rounded text-xs flex items-center gap-1">
                        {tech}
                        <button onClick={() => removeTech(idx, false)} className="text-red-400 hover:text-red-300"><X size={12} /></button>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdate(project.id)} disabled={saving} className="bg-green-500 hover:bg-green-600">
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} className="mr-1" />} Save
                  </Button>
                  <Button onClick={() => setEditingProject(null)} variant="outline"><X size={16} /> Cancel</Button>
                </div>
              </div>
            ) : (
              <>
                {project.image && (
                  <div className="relative overflow-hidden rounded mb-3 group">
                    <img src={project.image} alt={project.name} className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                )}
                <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                <p className="text-gray-300 text-sm mt-2 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {project.technologies?.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 rounded text-xs">{tech}</span>
                  ))}
                  {project.technologies?.length > 4 && (
                    <span className="text-gray-400 text-xs">+{project.technologies.length - 4} more</span>
                  )}
                </div>
                {project.link && project.link !== '#' && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 text-sm mt-2 flex items-center gap-1 hover:underline">
                    <ExternalLink size={14} /> View Project
                  </a>
                )}
                <div className="flex gap-2 mt-4">
                  <Button size="sm" onClick={() => setEditingProject(project)} className="bg-blue-500 hover:bg-blue-600 transition-all transform hover:scale-105"><Edit2 size={16} /></Button>
                  <Button size="sm" onClick={() => handleDelete(project.id)} disabled={deletingId === project.id} className="bg-red-500 hover:bg-red-600 transition-all transform hover:scale-105">
                    {deletingId === project.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                  </Button>
                </div>
              </>
            )}
          </Card>
        ))}
      </div>

      <style jsx>{`
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slide-down { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scale-in { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
        .animate-slide-up { animation: slide-up 0.4s ease-out; }
        .animate-slide-down { animation: slide-down 0.3s ease-out; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.2s ease-out; }
      `}</style>
    </div>
  );
};

export default ProjectsManager;
