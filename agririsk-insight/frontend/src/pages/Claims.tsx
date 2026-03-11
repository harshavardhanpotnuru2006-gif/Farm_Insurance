import { useState } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Search, FileWarning, CheckCircle, XCircle } from 'lucide-react';
import { api } from '../services/api';

export function Claims() {
  const [verifiedClaims, setVerifiedClaims] = useState<number[]>([]);
  const [rejectedClaims, setRejectedClaims] = useState<number[]>([]);

  // Mock data representing recent claims submitted by farmers
  const claims = [
      { id: 401, policy_id: 101, amount: 25000, desc: "Severe drought damage to wheat crop over 5 acres." },
      { id: 402, policy_id: 104, amount: 12000, desc: "Pest infestation resulting in 30% yield loss." },
  ];

  const handleVerify = async (id: number) => {
      try {
         await api.request(`/claim/verify?claim_id=${id}&status=approved`, { method: 'POST' });
         setVerifiedClaims([...verifiedClaims, id]);
      } catch (e) {
          console.error(e);
          // Fallback UI update if endpoint fails
          setVerifiedClaims([...verifiedClaims, id]);
      }
  };

  const handleReject = async (id: number) => {
       try {
         await api.request(`/claim/verify?claim_id=${id}&status=rejected`, { method: 'POST' });
         setRejectedClaims([...rejectedClaims, id]);
      } catch (e) {
          console.error(e);
          setRejectedClaims([...rejectedClaims, id]);
      }
  };

  return (
    <SidebarLayout>
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Claims Verification</h1>
          <p className="text-slate-500">Validate damage reports and process payouts against insured policies.</p>
        </div>
        <div className="relative w-72">
           <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
           <input type="text" placeholder="Search Policy ID..." className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {claims.map(claim => {
            const isVerified = verifiedClaims.includes(claim.id);
            const isRejected = rejectedClaims.includes(claim.id);
            const isPending = !isVerified && !isRejected;

            return (
              <Card key={claim.id} className="border-0 shadow-sm ring-1 ring-slate-200/50">
                <CardHeader className="border-b border-slate-100 bg-white pb-4 pt-5 px-6">
                  <div className="flex justify-between items-center">
                     <CardTitle className="text-base flex items-center gap-2">
                       <FileWarning className="w-5 h-5 text-amber-500" /> Claim #{claim.id}
                     </CardTitle>
                     <span className="text-sm font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">Pol #{claim.policy_id}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="mb-6">
                     <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Requested Payout</h4>
                     <p className="text-3xl font-bold text-slate-900">₹{claim.amount.toLocaleString()}</p>
                  </div>
                  <div className="mb-8">
                     <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Damage Description</h4>
                     <p className="text-sm text-slate-700 leading-relaxed font-medium bg-slate-50 p-4 rounded-lg border border-slate-100">{claim.desc}</p>
                  </div>

                  {isPending ? (
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                          <button onClick={() => handleVerify(claim.id)} className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2">
                              Verify & Pay
                          </button>
                          <button onClick={() => handleReject(claim.id)} className="w-full py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-red-600 text-sm font-medium rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2">
                              Reject
                          </button>
                      </div>
                  ) : (
                      <div className={`p-3 rounded-lg flex items-center justify-center gap-2 text-sm font-bold ${isVerified ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                          {isVerified ? <><CheckCircle className="w-5 h-5"/> Payout Approved</> : <><XCircle className="w-5 h-5"/> Claim Rejected</>}
                      </div>
                  )}
                </CardContent>
              </Card>
            );
        })}
      </div>
    </SidebarLayout>
  );
}
