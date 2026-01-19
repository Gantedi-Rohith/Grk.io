import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const EducationManager = () => {
  const { portfolioData, deleteEducation } = usePortfolio();
  const { toast } = useToast();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Education Management</h2>
        <Button className="bg-cyan-400 hover:bg-cyan-500 text-black"><Plus size={18} className="mr-2" />Add Education</Button>
      </div>

      <div className="grid gap-4">
        {portfolioData.education.map((edu) => (
          <Card key={edu.id} className="bg-slate-700 border-slate-600 p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                <p className="text-cyan-400">{edu.institution}</p>
                <p className="text-gray-400 text-sm">{edu.period}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="bg-blue-500 hover:bg-blue-600"><Edit2 size={16} /></Button>
                <Button size="sm" onClick={() => deleteEducation(edu.id)} className="bg-red-500 hover:bg-red-600"><Trash2 size={16} /></Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EducationManager;