import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ServicesManager = () => {
  const { portfolioData, deleteService } = usePortfolio();
  const { toast } = useToast();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Services Management</h2>
        <Button className="bg-cyan-400 hover:bg-cyan-500 text-black"><Plus size={18} className="mr-2" />Add Service</Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {portfolioData.services.map((service) => (
          <Card key={service.id} className="bg-slate-700 border-slate-600 p-4">
            <h3 className="text-lg font-semibold text-white">{service.title}</h3>
            <p className="text-gray-300 text-sm mt-2">{service.description}</p>
            <div className="flex gap-2 mt-4">
              <Button size="sm" className="bg-blue-500 hover:bg-blue-600"><Edit2 size={16} /></Button>
              <Button size="sm" onClick={() => deleteService(service.id)} className="bg-red-500 hover:bg-red-600"><Trash2 size={16} /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ServicesManager;