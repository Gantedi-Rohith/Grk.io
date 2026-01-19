import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ProjectsManager = () => {
  const { portfolioData, addProject, updateProject, deleteProject } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    technologies: [],
    image: '',
    link: ''
  });
  const [newTech, setNewTech] = useState('');

  const handleAdd = async () => {
    if (!newProject.name || !newProject.description) {
      toast({ title: "Error", description: "Name and Description are required", variant: "destructive" });
      return;
    }
    try {
      await addProject(newProject);
      setNewProject({ name: '', description: '', technologies: [], image: '', link: '' });
      setIsAdding(false);
      toast({ title: "Success", description: "Project added successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add project", variant: "destructive" });
    }
  };

  const handleUpdate = async (id) => {
    try {
      await updateProject(id, editingProject);
      setEditingProject(null);
      toast({ title: "Success", description: "Project updated successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update project", variant: "destructive" });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteProject(id);
        toast({ title: "Success", description: "Project deleted successfully" });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete project", variant: "destructive" });
      }
    }
  };

  const addTech = (isNew = true) => {
    if (!newTech.trim()) return;
    if (isNew) {
      setNewProject(prev => ({
        ...prev,
        technologies: [...(prev.technologies || []), newTech.trim()]
      }));
    } else {
      setEditingProject(prev => ({
        ...prev,
        technologies: [...(prev.technologies || []), newTech.trim()]
      }));
    }
    setNewTech('');
  };

  const removeTech = (index, isNew = true) => {
    if (isNew) {
      setNewProject(prev => ({
        ...prev,
        technologies: prev.technologies.filter((_, i) => i !== index)
      }));
    } else {
      setEditingProject(prev => ({
        ...prev,
        technologies: prev.technologies.filter((_, i) => i !== index)
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Projects Management</h2>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-cyan-400 hover:bg-cyan-500 text-black"
          data-testid="add-project-btn"
        >
          <Plus size={18} className="mr-2" />
          Add Project
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              placeholder="Project Name *"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="project-name-input"
            />
            <Input
              placeholder="Project Link"
              value={newProject.link}
              onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="project-link-input"
            />
          </div>
          <Input
            placeholder="Image URL"
            value={newProject.image}
            onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
            className="bg-slate-600 text-white border-slate-500"
            data-testid="project-image-input"
          />
          <Textarea
            placeholder="Description *"
            value={newProject.description}
            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            className="bg-slate-600 text-white border-slate-500"
            rows={3}
            data-testid="project-description-input"
          />
          <div className="space-y-2">
            <label className="text-sm text-gray-300">Technologies</label>
            <div className="flex gap-2">
              <Input
                placeholder="Add technology"
                value={newTech}
                onChange={(e) => setNewTech(e.target.value)}
                className="bg-slate-600 text-white border-slate-500"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTech(true))}
              />
              <Button type="button" onClick={() => addTech(true)} className="bg-cyan-400 hover:bg-cyan-500 text-black">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {newProject.technologies?.map((tech, idx) => (
                <span key={idx} className="bg-cyan-400/20 text-cyan-400 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  {tech}
                  <button onClick={() => removeTech(idx, true)} className="text-red-400 hover:text-red-300">
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd} className="bg-green-500 hover:bg-green-600" data-testid="save-new-project-btn">
              <Save size={16} className="mr-1" /> Save Project
            </Button>
            <Button onClick={() => setIsAdding(false)} variant="outline">
              <X size={16} className="mr-1" /> Cancel
            </Button>
          </div>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {portfolioData.projects?.map((project) => (
          <Card key={project.id} className="bg-slate-700 border-slate-600 p-4">
            {editingProject?.id === project.id ? (
              <div className="space-y-4">
                <Input
                  value={editingProject.name}
                  onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                  className="bg-slate-600 text-white border-slate-500"
                  placeholder="Project Name"
                />
                <Input
                  value={editingProject.link || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, link: e.target.value })}
                  className="bg-slate-600 text-white border-slate-500"
                  placeholder="Project Link"
                />
                <Input
                  value={editingProject.image || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                  className="bg-slate-600 text-white border-slate-500"
                  placeholder="Image URL"
                />
                <Textarea
                  value={editingProject.description}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  className="bg-slate-600 text-white border-slate-500"
                  rows={3}
                />
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Technologies</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add technology"
                      value={newTech}
                      onChange={(e) => setNewTech(e.target.value)}
                      className="bg-slate-600 text-white border-slate-500"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTech(false))}
                    />
                    <Button type="button" onClick={() => addTech(false)} className="bg-cyan-400 hover:bg-cyan-500 text-black">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {editingProject.technologies?.map((tech, idx) => (
                      <span key={idx} className="bg-cyan-400/20 text-cyan-400 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                        {tech}
                        <button onClick={() => removeTech(idx, false)} className="text-red-400 hover:text-red-300">
                          <X size={14} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdate(project.id)} className="bg-green-500 hover:bg-green-600">
                    <Save size={16} className="mr-1" /> Save
                  </Button>
                  <Button onClick={() => setEditingProject(null)} variant="outline">
                    <X size={16} className="mr-1" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {project.image && (
                  <img src={project.image} alt={project.name} className="w-full h-32 object-cover rounded mb-3" />
                )}
                <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                <p className="text-gray-300 text-sm mt-2">{project.description}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {project.technologies?.map((tech, idx) => (
                    <span key={idx} className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && project.link !== '#' && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 text-sm mt-2 block hover:underline">
                    View Project →
                  </a>
                )}
                <div className="flex gap-2 mt-4">
                  <Button size="sm" onClick={() => setEditingProject(project)} className="bg-blue-500 hover:bg-blue-600" data-testid={`edit-project-${project.id}`}>
                    <Edit2 size={16} />
                  </Button>
                  <Button size="sm" onClick={() => handleDelete(project.id)} className="bg-red-500 hover:bg-red-600" data-testid={`delete-project-${project.id}`}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              </>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProjectsManager;
