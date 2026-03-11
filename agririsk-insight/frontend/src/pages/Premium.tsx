import { useEffect, useState } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardContent } from '../components/Card';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Banknote, ShieldCheck, CheckCircle } from 'lucide-react';

export function Premium() {
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const id = localStorage.getItem('currentAssessmentId');
    if (id) {
      api.request(`/crop-assessment/${id}`)
         .then(setAssessment)
         .catch(console.error);
    }
  }, []);

  const handleGeneratePolicy = async () => {
    setSubmitting(true);
    try {
      if (!assessment) return;
      
      const payload = {
        farmer_id: assessment.farmer_id,
        risk_score: assessment.risk_score,
        premium: assessment.premium
      };
      
      await api.request('/policy', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      
      // Cleanup assessment ID so user starts fresh flow next time
      localStorage.removeItem('currentAssessmentId');
      navigate('/approval');
    } catch (err) {
      console.error(err);
      alert('Failed to generate policy');
    } finally {
      setSubmitting(false);
    }
  };

  if (!assessment) return (
    <SidebarLayout>
      <p className="text-slate-500 text-center mt-20">No assessment data available to quote premium.</p>
    </SidebarLayout>
  );

  return (
    <SidebarLayout>
      <div className="max-w-2xl mx-auto">
         <div className="mb-8 text-center mt-6">
          <div className="inline-flex w-16 h-16 bg-blue-100 text-blue-600 rounded-full items-center justify-center mb-4">
             <Banknote className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Policy Quote Generated</h1>
          <p className="text-slate-500 text-lg">Based on the risk analysis, here is the calculated premium.</p>
        </div>

        <Card className="border-0 shadow-2xl ring-1 ring-slate-200/50 overflow-hidden">
          <div className="bg-slate-900 text-white p-8 text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400"></div>
             <p className="text-blue-300 font-semibold tracking-widest uppercase text-sm mb-4">Final Annual Premium</p>
             <h2 className="text-6xl font-black mb-2 flex items-center justify-center gap-1">
               <span className="text-3xl text-slate-400 font-medium">₹</span>
               {assessment.premium.toLocaleString('en-IN')}
             </h2>
             <p className="text-slate-400 text-sm mt-4">Calculated as Base (₹2000) + Risk Score Weight (₹150 × {assessment.risk_score})</p>
          </div>
          <CardContent className="p-8 bg-white space-y-6">
             <h3 className="font-semibold text-slate-900 text-lg mb-4 border-b pb-2">Coverage Details</h3>
             
             <ul className="space-y-4">
               <li className="flex items-start gap-3">
                 <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                 <div><span className="font-medium text-slate-900 block">Yield Protection Guarantee</span><span className="text-sm text-slate-500">Covers revenue loss strictly tied to the recorded yield baseline.</span></div>
               </li>
               <li className="flex items-start gap-3">
                 <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                 <div><span className="font-medium text-slate-900 block">Climate & Drought Clause</span><span className="text-sm text-slate-500">Active protection during significant rainfall deviations recorded in the weather analysis.</span></div>
               </li>
               <li className="flex items-start gap-3">
                 <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                 <div><span className="font-medium text-slate-900 block">Pest Impact Buffer</span><span className="text-sm text-slate-500">Partial payouts scaling with verified infestation damage.</span></div>
               </li>
             </ul>

             <div className="pt-6 mt-6 border-t border-slate-100">
               <button 
                  onClick={handleGeneratePolicy}
                  disabled={submitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 text-lg disabled:opacity-70"
                >
                  {submitting ? "Processing..." : <><CheckCircle className="w-5 h-5"/> Send Application For Approval</>}
                </button>
             </div>
          </CardContent>
        </Card>
      </div>
    </SidebarLayout>
  );
}
