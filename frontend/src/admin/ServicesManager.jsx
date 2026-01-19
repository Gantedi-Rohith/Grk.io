import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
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

const ServicesManager = () => {
  const { portfolioData, addService, updateService, deleteService } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [newService, setNewService] = useState({
    title: '',
    icon: 'Globe',
    description: ''
  });

  const icons = ['Globe', 'Smartphone', 'Palette', 'Code', 'Database', 'Cloud', 'Shield', 'Zap'];

  const handleAdd = async () => {
    if (!newService.title || !newService.description) {
      toast({ title: "Error", description: "Title and Description are required", variant: "destructive" });
      return;
    }
    try {
      await addService(newService);
      setNewService({ title: '', icon: 'Globe', description: '' });
      setIsAdding(false);
      toast({ title: "Success", description: "Service added successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add service", variant: "destructive" });
    }
  };

  const handleUpdate = async (id) => {
    try {
      await updateService(id, editingService);
      setEditingService(null);
      toast({ title: "Success", description: "Service updated successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update service", variant: "destructive" });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await deleteService(id);
        toast({ title: "Success", description: "Service deleted successfully" });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete service", variant: "destructive" });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Services Management</h2>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-cyan-400 hover:bg-cyan-500 text-black"
          data-testid="add-service-btn"
        >
          <Plus size={18} className="mr-2" />
          Add Service
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              placeholder="Service Title *"
              value={newService.title}
              onChange={(e) => setNewService({ ...newService, title: e.target.value })}
              className="bg-slate-600 text-white border-slate-500"
              data-testid="service-title-input"
            />
            <Select 
              value={newService.icon}
              onValueChange={(value) => setNewService({ ...newService, icon: value })}
            >
              <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                <SelectValue placeholder="Select icon" />
              </SelectTrigger>
              <SelectContent>
                {icons.map(icon => (
                  <SelectItem key={icon} value={icon}>{icon}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Textarea
            placeholder="Description *"
            value={newService.description}
            onChange={(e) => setNewService({ ...newService, description: e.target.value })}
            className="bg-slate-600 text-white border-slate-500"
            rows={3}
            data-testid="service-description-input"
          />
          <div className="flex gap-2">
            <Button onClick={handleAdd} className="bg-green-500 hover:bg-green-600" data-testid="save-new-service-btn">
              <Save size={16} className="mr-1" /> Save Service
            </Button>
            <Button onClick={() => setIsAdding(false)} variant="outline">
              <X size={16} className="mr-1" /> Cancel
            </Button>
          </div>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {portfolioData.services?.map((service) => (
          <Card key={service.id} className="bg-slate-700 border-slate-600 p-4">
            {editingService?.id === service.id ? (
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    value={editingService.title}
                    onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                    className="bg-slate-600 text-white border-slate-500"
                    placeholder="Service Title"
                  />
                  <Select 
                    value={editingService.icon || 'Globe'}
                    onValueChange={(value) => setEditingService({ ...editingService, icon: value })}
                  >
                    <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {icons.map(icon => (
                        <SelectItem key={icon} value={icon}>{icon}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Textarea
                  value={editingService.description}
                  onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                  className="bg-slate-600 text-white border-slate-500"
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdate(service.id)} className="bg-green-500 hover:bg-green-600">
                    <Save size={16} className="mr-1" /> Save
                  </Button>
                  <Button onClick={() => setEditingService(null)} variant="outline">
                    <X size={16} className="mr-1" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-cyan-400/20 rounded-lg">
                    <span className="text-cyan-400 text-lg">{service.icon}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                </div>
                <p className="text-gray-300 text-sm">{service.description}</p>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" onClick={() => setEditingService(service)} className="bg-blue-500 hover:bg-blue-600" data-testid={`edit-service-${service.id}`}>
                    <Edit2 size={16} />
                  </Button>
                  <Button size="sm" onClick={() => handleDelete(service.id)} className="bg-red-500 hover:bg-red-600" data-testid={`delete-service-${service.id}`}>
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

export default ServicesManager;
