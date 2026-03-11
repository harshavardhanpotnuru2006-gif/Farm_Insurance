import { useState } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { UserPlus, MapPin, Maximize, Phone } from 'lucide-react';

export function FarmerEntry() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    farmer_name: '',
    location: '',
    farm_size: '',
    contact_number: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        farm_size: parseFloat(formData.farm_size)
      };
      await api.request('/farmer', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      // Redirect to crop-entry directly
      navigate('/crop-entry');
    } catch (err) {
      console.error(err);
      alert('Failed to register farmer');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SidebarLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Farmer Registration</h1>
          <p className="text-slate-500">Collect demographic and operational data for the primary insured party.</p>
        </div>

        <Card className="border-0 shadow-lg ring-1 ring-slate-200/50">
          <CardHeader className="border-b border-slate-100 bg-white pb-5 pt-6 px-8 rounded-t-xl">
            <CardTitle className="text-xl">Primary Details</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Full Name</label>
                <div className="relative">
                  <UserPlus className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input required
                    type="text" value={formData.farmer_name} onChange={e => setFormData({...formData, farmer_name: e.target.value})}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                    placeholder="E.g., Ramesh Kumar" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Location (District/State)</label>
                  <div className="relative">
                    <MapPin className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input required
                      type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                      placeholder="Pune, Maharashtra" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Farm Size (Hectares)</label>
                  <div className="relative">
                    <Maximize className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input required
                      type="number" step="0.1" value={formData.farm_size} onChange={e => setFormData({...formData, farm_size: e.target.value})}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                      placeholder="12.5" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Contact Number</label>
                <div className="relative">
                  <Phone className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input required
                    type="tel" value={formData.contact_number} onChange={e => setFormData({...formData, contact_number: e.target.value})}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                    placeholder="+91 9876543210" />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button 
                  type="submit" disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2"
                >
                  {submitting ? "Saving..." : "Save & Continue to Crop Data"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </SidebarLayout>
  );
}
