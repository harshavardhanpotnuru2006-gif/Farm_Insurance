import { useState } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { TestTube2, Sparkles, Loader2, FlaskConical } from 'lucide-react';
import { api } from '../services/api';

export function SoilAnalysis() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const [formData, setFormData] = useState({
    soil_type: 'Loamy',
    ph: 6.8,
    nitrogen: 100,
    phosphorus: 100,
    potassium: 100,
    organic_carbon: 2.0,
    moisture: 30,
    water_retention: 70
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        soil_type: formData.soil_type,
        ph: parseFloat(formData.ph.toString()),
        nitrogen: parseFloat(formData.nitrogen.toString()),
        phosphorus: parseFloat(formData.phosphorus.toString()),
        potassium: parseFloat(formData.potassium.toString()),
        organic_carbon: parseFloat(formData.organic_carbon.toString()),
        moisture: parseFloat(formData.moisture.toString()),
        water_retention: parseFloat(formData.water_retention.toString())
      };
      
      const response = await api.request('/soil-analysis', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      setResult(response);
    } catch (err) {
      console.error(err);
      alert('Failed to analyze soil diagnostics');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <SidebarLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Soil Health Diagnostics</h1>
        <p className="text-slate-500">Evaluating fertility indices, organic composition, and subsurface moisture retention.</p>
      </div>

      {!result ? (
        <Card className="border-0 shadow-lg ring-1 ring-slate-200/50 max-w-4xl mx-auto">
          <CardHeader className="border-b border-slate-100 bg-white pb-5 pt-6 px-8 rounded-t-xl">
            <CardTitle className="text-xl flex items-center gap-2"><FlaskConical className="w-5 h-5 text-emerald-600"/> Soil Parameter Input</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Soil Type Base</label>
                  <select 
                    value={formData.soil_type} onChange={e => setFormData({...formData, soil_type: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 font-medium"
                  >
                    <option>Loamy</option>
                    <option>Alluvial</option>
                    <option>Black</option>
                    <option>Red</option>
                    <option>Laterite</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Soil pH</label>
                  <input required type="number" step="0.1" value={formData.ph} onChange={e => setFormData({...formData, ph: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 font-medium" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-slate-100">
                 <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Nitrogen (N)</label>
                  <input required type="number" value={formData.nitrogen} onChange={e => setFormData({...formData, nitrogen: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Phosphorus (P)</label>
                  <input required type="number" value={formData.phosphorus} onChange={e => setFormData({...formData, phosphorus: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Potassium (K)</label>
                  <input required type="number" value={formData.potassium} onChange={e => setFormData({...formData, potassium: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 font-medium" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Organic Carbon (%)</label>
                  <input required type="number" step="0.1" value={formData.organic_carbon} onChange={e => setFormData({...formData, organic_carbon: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Soil Moisture (%)</label>
                  <input required type="number" step="0.1" value={formData.moisture} onChange={e => setFormData({...formData, moisture: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Water Retention Cap (%)</label>
                  <input required type="number" step="0.1" value={formData.water_retention} onChange={e => setFormData({...formData, water_retention: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 font-medium" />
                </div>
              </div>

              <div className="pt-6 flex justify-end">
                <button 
                  type="submit" disabled={loading}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-8 rounded-lg shadow-md transition-colors flex items-center gap-2 text-lg"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <TestTube2 className="w-5 h-5"/>}
                  {loading ? "Analyzing..." : "Run Soil Analysis"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
           
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className={`px-6 py-2 rounded-full font-bold text-lg ${
                    result.soil_risk_level === 'Low' ? 'bg-emerald-100 text-emerald-700' :
                    result.soil_risk_level === 'Moderate' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                 }`}>
                   {result.soil_risk_level} Risk Category
                 </div>
                 <div className="text-slate-500 font-medium text-lg">Overall Health Score: <span className="font-bold text-slate-900">{result.soil_score}/100</span></div>
              </div>
              <button onClick={handleReset} className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                ← Run Another Analysis
              </button>
           </div>

           <Card className="border-0 shadow-sm ring-1 ring-emerald-200 bg-emerald-50/30">
             <CardContent className="p-6 flex items-start gap-4">
               <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center shrink-0 mt-1"><Sparkles className="w-5 h-5"/></div>
               <div>
                  <h3 className="text-emerald-900 font-bold mb-1">Diagnostic Intelligence Insight</h3>
                  <p className="text-emerald-800 font-medium leading-relaxed">{result.insight}</p>
               </div>
             </CardContent>
           </Card>

           <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg ring-1 ring-slate-200/50">
                <CardHeader className="border-b border-slate-100 bg-white pb-4 pt-6 px-6">
                  <CardTitle>Macro-Nutrient Radar Profile</CardTitle>
                </CardHeader>
                <CardContent className="p-6 h-96 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                      { subject: 'Nitrogen (N)', A: result.nutrient_profile.nitrogen, fullMark: 150 },
                      { subject: 'Phosphorus (P)', A: result.nutrient_profile.phosphorus, fullMark: 150 },
                      { subject: 'Potassium (K)', A: result.nutrient_profile.potassium, fullMark: 150 },
                      { subject: 'Organic Matter', A: result.nutrient_profile.organic_carbon, fullMark: 150 },
                      { subject: 'Moisture Ret.', A: result.nutrient_profile.moisture_retention, fullMark: 150 },
                    ]}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis dataKey="subject" tick={{fill: '#475569', fontSize: 13, fontWeight: 500}} />
                      <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                      <Radar name="Soil Profile" dataKey="A" stroke="#10b981" strokeWidth={3} fill="#10b981" fillOpacity={0.4} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg ring-1 ring-slate-200/50">
                <CardHeader className="border-b border-slate-100 bg-white pb-4 pt-6 px-6">
                  <CardTitle>Subsurface Moisture by Depth (%)</CardTitle>
                </CardHeader>
                <CardContent className="p-6 h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { depth: '0-10cm', moisture: result.moisture_depth_profile.depth_0_10, ideal: 30 },
                      { depth: '10-30cm', moisture: result.moisture_depth_profile.depth_10_30, ideal: 35 },
                      { depth: '30-60cm', moisture: result.moisture_depth_profile.depth_30_60, ideal: 38 },
                      { depth: '60-100cm', moisture: result.moisture_depth_profile.depth_60_100, ideal: 40 },
                    ]} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                      <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <YAxis dataKey="depth" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontWeight: 500}} />
                      <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Bar dataKey="moisture" fill="#0ea5e9" name="Actual Moisture" radius={[0, 4, 4, 0]} barSize={24} />
                      <Bar dataKey="ideal" fill="#cbd5e1" name="Ideal Baseline" radius={[0, 4, 4, 0]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
           </div>
        </div>
      )}
    </SidebarLayout>
  );
}
