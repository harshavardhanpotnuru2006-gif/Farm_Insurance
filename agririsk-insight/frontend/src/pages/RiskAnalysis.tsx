import { useEffect, useState } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { RiskGauge } from '../charts/RiskGauge';
import { Sparkles, Loader2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';

export function RiskAnalysis() {
  const [assessment, setAssessment] = useState<any>(null);
  const [llmInsight, setLlmInsight] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRiskAndInsight = async () => {
      try {
        const id = localStorage.getItem('currentAssessmentId');
        if (!id) return setLoading(false);
        
        const data = await api.request(`/crop-assessment/${id}`);
        setAssessment(data);

        // Fetch LLM Insights using the calculated risk score
        const llmData = await api.request('/llm-analysis', {
          method: 'POST',
          body: JSON.stringify({ risk_score: data.risk_score })
        });
        setLlmInsight(llmData.explanation);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRiskAndInsight();
  }, []);

  if (loading) return (
    <SidebarLayout>
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    </SidebarLayout>
  );

  if (!assessment) return (
    <SidebarLayout>
      <p className="text-slate-500 text-center mt-20">No active assessment found. Please complete the Crop Assessment first.</p>
    </SidebarLayout>
  );

  const factorData = [
    { name: 'Climate', value: 35 },
    { name: 'Soil', value: 25 },
    { name: 'Pest/Yield', value: 40 }
  ];

  return (
    <SidebarLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Risk Calculation Engine</h1>
        <p className="text-slate-500">FastAPI computed weighted risk score and Gemini LLM generated insights.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Risk Gauge */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <Card className="border-0 shadow-lg ring-1 ring-slate-200/50 flex flex-col overflow-hidden h-full">
            <div className="flex-1 py-12 px-8 flex flex-col items-center justify-center bg-gradient-to-b from-white to-slate-50">
              <h3 className="text-slate-400 font-bold tracking-[0.2em] uppercase text-xs mb-8">Total Risk Score</h3>
              <div className="transform scale-125 mb-10 w-64 h-64 flex items-center justify-center transition-all duration-300">
                <RiskGauge value={assessment.risk_score} />
              </div>
              
               {assessment.risk_score < 30 ? (
                    <span className="px-8 py-2.5 rounded-full bg-emerald-100 text-emerald-800 text-xl font-bold flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5" /> Low Risk
                    </span>
                  ) : assessment.risk_score <= 60 ? (
                    <span className="px-8 py-2.5 rounded-full bg-amber-100 text-amber-800 text-xl font-bold flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" /> Moderate Risk
                    </span>
                  ) : (
                    <span className="px-8 py-2.5 rounded-full bg-red-100 text-red-800 text-xl font-bold flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" /> High Risk
                    </span>
                  )}
            </div>
          </Card>
        </div>

        {/* Breakdown & LLM Insight */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Card className="border-0 shadow-lg ring-1 ring-slate-200/50">
            <CardHeader className="border-b border-slate-100 bg-white pb-4 pt-6 px-6">
              <CardTitle>Factor Weight Contribution</CardTitle>
            </CardHeader>
            <CardContent className="p-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={factorData} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                  <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontWeight: 500}} />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="value" fill="#3b82f6" name="Weight %" radius={[0, 4, 4, 0]} barSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg ring-1 ring-blue-200 bg-blue-50/50">
             <CardHeader className="pb-2 pt-6 px-6 flex flex-row items-center gap-2">
               <Sparkles className="w-5 h-5 text-blue-600" />
               <CardTitle className="text-blue-900">LLM Generation Insight</CardTitle>
             </CardHeader>
             <CardContent className="p-6 pt-2">
               <p className="text-blue-800 leading-relaxed font-medium">
                 {llmInsight || "Analyzing contextual risk parameters..."}
               </p>
             </CardContent>
          </Card>
        </div>
      </div>
    </SidebarLayout>
  );
}
