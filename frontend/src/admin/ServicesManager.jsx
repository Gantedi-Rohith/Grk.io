import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Plus, Edit2, Trash2, Save, X, Loader2, CheckCircle, Globe, Smartphone, Palette, Code, Database, Cloud, Shield, Zap } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const iconComponents = { Globe, Smartphone, Palette, Code, Database, Cloud, Shield, Zap };
const icons = Object.keys(iconComponents);

const ServicesManager = () => {
  const { portfolioData, addService, updateService, deleteService, loading } = usePortfolio();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [newService, setNewService] = useState({ title: '', icon: 'Globe', description: '' });

  const handleAdd = async () => {
    if (!newService.title || !newService.description) {
      toast({ title: "Error", description: "Title and Description are required", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      await addService(newService);
      setNewService({ title: '', icon: 'Globe', description: '' });
      setIsAdding(false);
      toast({ title: "✓ Success", description: "Service added successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to add service", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (id) => {
    setSaving(true);
    try {
      await updateService(id, editingService);
      setEditingService(null);
      toast({ title: "✓ Success", description: "Service updated successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to update service", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this service?')) {
      setDeletingId(id);
      try {
        await deleteService(id);
        toast({ title: "✓ Deleted", description: "Service deleted successfully" });
      } catch (err) {
        toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
      } finally {
        setDeletingId(null);
      }
    }
  };

  const renderIcon = (iconName) => {
    const IconComponent = iconComponents[iconName] || Globe;
    return <IconComponent className="text-cyan-400" size={24} />;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Loader2 className="animate-spin text-cyan-400 mb-4" size={48} />
        <p className="text-gray-400">Loading services...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Services Management</h2>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-cyan-400 hover:bg-cyan-500 text-black transition-all transform hover:scale-105">
          <Plus size={18} className="mr-2" /> Add Service
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-slate-700 border-slate-600 p-4 space-y-4 animate-slide-down">
          <div className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Service Title *" value={newService.title} onChange={(e) => setNewService({ ...newService, title: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" />
            <Select value={newService.icon} onValueChange={(value) => setNewService({ ...newService, icon: value })}>
              <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                <SelectValue placeholder="Select icon" />
              </SelectTrigger>
              <SelectContent>
                {icons.map(icon => (
                  <SelectItem key={icon} value={icon}>
                    <span className="flex items-center gap-2">{renderIcon(icon)} {icon}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Textarea placeholder="Description *" value={newService.description} onChange={(e) => setNewService({ ...newService, description: e.target.value })} className="bg-slate-600 text-white border-slate-500 focus:border-cyan-400" rows={3} />
          <div className="flex gap-2">
            <Button onClick={handleAdd} disabled={saving} className="bg-green-500 hover:bg-green-600 transition-all">
              {saving ? <Loader2 size={16} className="animate-spin mr-1" /> : <Save size={16} className="mr-1" />} {saving ? 'Saving...' : 'Save'}
            </Button>
            <Button onClick={() => setIsAdding(false)} variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
          </div>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {portfolioData.services?.map((service, index) => (
          <Card key={service.id} className={`bg-slate-700 border-slate-600 p-4 transition-all duration-300 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/10 ${deletingId === service.id ? 'opacity-50 scale-95' : ''}`} style={{ animationDelay: `${index * 50}ms` }}>
            {editingService?.id === service.id ? (
              <div className="space-y-4 animate-fade-in">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input value={editingService.title} onChange={(e) => setEditingService({ ...editingService, title: e.target.value })} className="bg-slate-600 text-white border-slate-500" placeholder="Service Title" />
                  <Select value={editingService.icon || 'Globe'} onValueChange={(value) => setEditingService({ ...editingService, icon: value })}>
                    <SelectTrigger className="bg-slate-600 text-white border-slate-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {icons.map(icon => (
                        <SelectItem key={icon} value={icon}>
                          <span className="flex items-center gap-2">{renderIcon(icon)} {icon}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Textarea value={editingService.description} onChange={(e) => setEditingService({ ...editingService, description: e.target.value })} className="bg-slate-600 text-white border-slate-500" rows={3} />
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdate(service.id)} disabled={saving} className="bg-green-500 hover:bg-green-600">
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} className="mr-1" />} Save
                  </Button>
                  <Button onClick={() => setEditingService(null)} variant="outline"><X size={16} /> Cancel</Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-cyan-400/10 rounded-lg transition-all duration-300 hover:bg-cyan-400/20">
                    {renderIcon(service.icon)}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                </div>
                <p className="text-gray-300 text-sm line-clamp-3">{service.description}</p>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" onClick={() => setEditingService(service)} className="bg-blue-500 hover:bg-blue-600 transition-all transform hover:scale-105"><Edit2 size={16} /></Button>
                  <Button size="sm" onClick={() => handleDelete(service.id)} disabled={deletingId === service.id} className="bg-red-500 hover:bg-red-600 transition-all transform hover:scale-105">
                    {deletingId === service.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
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
        .animate-slide-up { animation: slide-up 0.4s ease-out; }
        .animate-slide-down { animation: slide-down 0.3s ease-out; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default ServicesManager;
