import { useEffect, useState } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { ThermometerSun, Droplets, Leaf, ShieldAlert } from 'lucide-react';

export function CropEntry() {
  const navigate = useNavigate();
  const [farmers, setFarmers] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    farmer_id: '',
    crop_type: 'Wheat',
    soil_type: 'Alluvial',
    rainfall: '800',
    temperature: '26',
    pest_history: '30',
    yield_history: '8.5'
  });

  useEffect(() => {
    api.request('/farmers').then(data => {
      setFarmers(data);
      if (data.length > 0 && !formData.farmer_id) {
        setFormData(f => ({...f, farmer_id: data[data.length - 1].id.toString()}));
      }
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        farmer_id: parseInt(formData.farmer_id),
        crop_type: formData.crop_type,
        soil_type: formData.soil_type,
        rainfall: parseFloat(formData.rainfall),
        temperature: parseFloat(formData.temperature),
        pest_history: parseFloat(formData.pest_history),
        yield_history: parseFloat(formData.yield_history)
      };
      
      const response = await api.request('/crop-assessment', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      
      // Store current assessment ID to view results later
      localStorage.setItem('currentAssessmentId', response.id);
      
      navigate('/weather-analysis');
    } catch (err) {
      console.error(err);
      alert('Failed to save assessment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SidebarLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Crop & Environmental Assessment</h1>
          <p className="text-slate-500">Record agricultural parameters for risk evaluation.</p>
        </div>

        <Card className="border-0 shadow-lg ring-1 ring-slate-200/50">
          <CardHeader className="border-b border-slate-100 bg-white pb-5 pt-6 px-8 rounded-t-xl">
            <CardTitle className="text-xl flex items-center gap-2"><Leaf className="w-5 h-5 text-blue-600"/> Assessment Metrics</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Select Farmer</label>
                <select 
                  required value={formData.farmer_id} 
                  onChange={e => setFormData({...formData, farmer_id: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium"
                >
                  <option value="" disabled>Select a registered farmer</option>
                  {farmers.map(f => (
                    <option key={f.id} value={f.id}>{f.farmer_name} ({f.location})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Crop Type</label>
                  <select 
                    value={formData.crop_type} onChange={e => setFormData({...formData, crop_type: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium"
                  >
                    <option>Wheat</option>
                    <option>Rice</option>
                    <option>Cotton</option>
                    <option>Sugarcane</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Soil Type</label>
                  <select 
                    value={formData.soil_type} onChange={e => setFormData({...formData, soil_type: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium"
                  >
                    <option>Alluvial</option>
                    <option>Red</option>
                    <option>Black</option>
                    <option>Laterite</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2"><ThermometerSun className="w-4 h-4"/> Temperature (°C)</label>
                  <input required type="number" step="0.1" value={formData.temperature} onChange={e => setFormData({...formData, temperature: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2"><Droplets className="w-4 h-4"/> Rainfall (mm)</label>
                  <input required type="number" value={formData.rainfall} onChange={e => setFormData({...formData, rainfall: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2"><ShieldAlert className="w-4 h-4"/> Pest History (0-100 severity)</label>
                  <input required type="number" min="0" max="100" value={formData.pest_history} onChange={e => setFormData({...formData, pest_history: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Past Crop Yield (tons/ha)</label>
                  <input required type="number" step="0.1" value={formData.yield_history} onChange={e => setFormData({...formData, yield_history: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium" />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button 
                  type="submit" disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors"
                >
                  {submitting ? "Calculating..." : "Run Assessment"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </SidebarLayout>
  );
}
