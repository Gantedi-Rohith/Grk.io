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

const EducationManager = () => {
  const { portfolioData, addEducation, updateEducation, deleteEducation } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingEdu, setEditingEdu] = useState(null);
  const [newEdu, setNewEdu] = useState({
    degree: '',
    institution: '',
    period: '',
    logo: 'GraduationCap'
  });

  const logos = ['GraduationCap', 'School', 'Book', 'Award', 'Certificate'];

  const handleAdd = async () => {
    if (!newEdu.degree || !newEdu.institution || !newEdu.period) {
      toast({ title: "Error", description: "All fields are required", variant: "destructive" });
      return;
    }
    try {
      await addEducation(newEdu);
      setNewEdu({ degree: '', institution: '', period: '', logo: 'GraduationCap' });
      setIsAdding(false);
      toast({ title: "Success", description: "Education added successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add education", variant: "destructive" });
    }
  };

  const handleUpdate = async (id) => {
    try {
      await updateEducation(id, editingEdu);
      setEditingEdu(null);
      toast({ title: "Success", description: "Education updated successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update education", variant: "destructive" });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this education entry?')) {
      try {
        await deleteEducation(id);
        toast({ title: "Success", description: "Education deleted successfully" });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete education", variant: "destructive" });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Education Management</h2>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-cyan-400 hover:bg-cyan-500 text-black"
          data-testid="add-education-btn"
        >
          <Plus size={18} className="mr-2" />
          Add Education
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              placeholder="Degree / Certificate *"
              value={newEdu.degree}
              onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="edu-degree-input"
            />
            <Input
              placeholder="Institution *"
              value={newEdu.institution}
              onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="edu-institution-input"
            />
            <Input
              placeholder="Period (e.g., 2017 - 2021) *"
              value={newEdu.period}
              onChange={(e) => setNewEdu({ ...newEdu, period: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="edu-period-input"
            />
            <Select 
              value={newEdu.logo}
              onValueChange={(value) => setNewEdu({ ...newEdu, logo: value })}
            >
              <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                <SelectValue placeholder="Select icon" />
              </SelectTrigger>
              <SelectContent>
                {logos.map(logo => (
                  <SelectItem key={logo} value={logo}>{logo}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd} className="bg-green-500 hover:bg-green-600" data-testid="save-new-edu-btn">
              <Save size={16} className="mr-1" /> Save Education
            </Button>
            <Button onClick={() => setIsAdding(false)} variant="outline">
              <X size={16} className="mr-1" /> Cancel
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {portfolioData.education?.map((edu) => (
          <Card key={edu.id} className="bg-slate-700 border-slate-600 p-4">
            {editingEdu?.id === edu.id ? (
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    value={editingEdu.degree}
                    onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
                    className="bg-slate-600 text-white border-slate-500"
                    placeholder="Degree"
                  />
                  <Input
                    value={editingEdu.institution}
                    onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                    className="bg-slate-600 text-white border-slate-500"
                    placeholder="Institution"
                  />
                  <Input
                    value={editingEdu.period}
                    onChange={(e) => setEditingEdu({ ...editingEdu, period: e.target.value })}
                    className="bg-slate-600 text-white border-slate-500"
                    placeholder="Period"
                  />
                  <Select 
                    value={editingEdu.logo || 'GraduationCap'}
                    onValueChange={(value) => setEditingEdu({ ...editingEdu, logo: value })}
                  >
                    <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {logos.map(logo => (
                        <SelectItem key={logo} value={logo}>{logo}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdate(edu.id)} className="bg-green-500 hover:bg-green-600">
                    <Save size={16} className="mr-1" /> Save
                  </Button>
                  <Button onClick={() => setEditingEdu(null)} variant="outline">
                    <X size={16} className="mr-1" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-cyan-400/20 rounded-lg">
                    <span className="text-cyan-400 text-lg">{edu.logo}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                    <p className="text-cyan-400">{edu.institution}</p>
                    <p className="text-gray-400 text-sm">{edu.period}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setEditingEdu(edu)} className="bg-blue-500 hover:bg-blue-600" data-testid={`edit-edu-${edu.id}`}>
                    <Edit2 size={16} />
                  </Button>
                  <Button size="sm" onClick={() => handleDelete(edu.id)} className="bg-red-500 hover:bg-red-600" data-testid={`delete-edu-${edu.id}`}>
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

export default EducationManager;
