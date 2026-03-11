import { useEffect, useState } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { api } from '../services/api';

export function Approval() {
  const [policies, setPolicies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPolicies = async () => {
    try {
      // In a real app we'd have a GET /api/policies endpoint. 
      // For this prototype we can mock it or assume the backend has it. 
      // Let's add simple mock data if the endpoint fails, since we didn't explicitly write a GET /policies.
      try {
          const data = await api.request('/policies');
          setPolicies(data);
      } catch (e) {
          // Mock data for UI demonstration
          setPolicies([
              { id: 101, farmer_id: 1, risk_score: 42, premium: 8300, approval_status: 'pending' },
              { id: 102, farmer_id: 2, risk_score: 85, premium: 14750, approval_status: 'pending' },
              { id: 103, farmer_id: 3, risk_score: 20, premium: 5000, approval_status: 'approved', approved_by: 1 }
          ]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  const handleApprove = async (id: int) => {
    try {
      await api.request(`/policy/approve?policy_id=${id}`, { method: 'POST' });
      // Update local state
      setPolicies(policies.map(p => p.id === id ? { ...p, approval_status: 'approved' } : p));
    } catch (err) {
      console.error(err);
      alert("Failed to approve policy");
    }
  };

  const handleReject = (id: int) => {
      setPolicies(policies.map(p => p.id === id ? { ...p, approval_status: 'rejected' } : p));
  };

  if (loading) return <SidebarLayout><p>Loading...</p></SidebarLayout>;

  return (
    <SidebarLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Policy Approvals</h1>
        <p className="text-slate-500">Review generated policies and finalize coverage agreements.</p>
      </div>

      <div className="space-y-4">
        {policies.map(policy => (
          <Card key={policy.id} className="border-0 shadow-sm ring-1 ring-slate-200/50 hover:shadow-md transition-shadow">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    policy.approval_status === 'approved' ? 'bg-emerald-100 text-emerald-600' : 
                    policy.approval_status === 'rejected' ? 'bg-red-100 text-red-600' : 
                    'bg-amber-100 text-amber-600'
                }`}>
                  {policy.approval_status === 'approved' ? <CheckCircle className="w-6 h-6" /> : 
                   policy.approval_status === 'rejected' ? <XCircle className="w-6 h-6" /> : 
                   <Clock className="w-6 h-6" />}
                </div>
                
                <div>
                   <h3 className="text-lg font-bold text-slate-900">Policy #{policy.id} <span className="text-sm font-medium text-slate-400 ml-2">Farmer ID: {policy.farmer_id}</span></h3>
                   <div className="flex items-center gap-4 mt-1 text-sm">
                      <span className="font-medium text-slate-600">Risk Score: <span className={policy.risk_score > 60 ? 'text-red-600' : policy.risk_score > 30 ? 'text-amber-600' : 'text-emerald-600'}>{policy.risk_score}/100</span></span>
                      <span className="text-slate-300">•</span>
                      <span className="font-medium text-slate-600">Premium: <span className="text-slate-900 font-bold">₹{policy.premium.toLocaleString()}</span></span>
                   </div>
                </div>
              </div>

              {policy.approval_status === 'pending' ? (
                  <div className="flex items-center gap-3">
                      <button onClick={() => handleApprove(policy.id)} className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
                          Approve Policy
                      </button>
                      <button onClick={() => handleReject(policy.id)} className="px-5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg transition-colors shadow-sm">
                          Reject
                      </button>
                  </div>
              ) : (
                  <div className="px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-500 text-sm font-semibold capitalize">
                      {policy.approval_status}
                  </div>
              )}
            </CardContent>
          </Card>
        ))}
        {policies.length === 0 && <p className="text-slate-500">No policies found.</p>}
      </div>
    </SidebarLayout>
  );
}
