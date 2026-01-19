import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ExperienceManager = () => {
  const { portfolioData, deleteExperience } = usePortfolio();
  const { toast } = useToast();

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this experience?')) {
      deleteExperience(id);
      toast({ title: 'Success', description: 'Experience deleted successfully' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Experience Management</h2>
        <Button className="bg-cyan-400 hover:bg-cyan-500 text-black">
          <Plus size={18} className="mr-2" />
          Add Experience
        </Button>
      </div>

      <div className="grid gap-4">
        {portfolioData.experience.map((exp) => (
          <Card key={exp.id} className="bg-slate-700 border-slate-600 p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
                <p className="text-cyan-400">{exp.company}</p>
                <p className="text-gray-400 text-sm">{exp.period}</p>
                <p className="text-gray-300 mt-2">{exp.description}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                  <Edit2 size={16} />
                </Button>
                <Button size="sm" onClick={() => handleDelete(exp.id)} className="bg-red-500 hover:bg-red-600">
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ExperienceManager;