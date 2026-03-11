import { useEffect, useState } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardContent } from '../components/Card';
import { Users, FileCheck, Banknote, FileWarning } from 'lucide-react';
import { api } from '../services/api';

export function Dashboard() {
  const [stats, setStats] = useState({ farmers: 0, approvals: 0, policies: 0, claims: 0 });

  useEffect(() => {
    // Quickly fetch the number of farmers since we have the end-point
    api.request('/farmers').then((data: any[]) => {
      setStats(s => ({ ...s, farmers: data.length }));
    }).catch(console.error);
  }, []);

  return (
    <SidebarLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Officer Overview</h1>
        <p className="text-slate-500">Welcome to your InsForge operational dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Farmers Assessed" value={stats.farmers} icon={Users} color="text-blue-600" bg="bg-blue-100" />
        <StatCard title="Pending Approvals" value={stats.approvals} icon={FileCheck} color="text-amber-600" bg="bg-amber-100" />
        <StatCard title="Active Policies" value={stats.policies} icon={Banknote} color="text-emerald-600" bg="bg-emerald-100" />
        <StatCard title="Recent Claims" value={stats.claims} icon={FileWarning} color="text-red-600" bg="bg-red-100" />
      </div>

      <div className="mt-8">
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/50">
          <CardContent className="p-8 pb-12 text-center text-slate-500">
            <LayoutDashboardIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <h3 className="text-lg font-medium text-slate-700 mb-2">Live Insights Pipeline Active</h3>
            <p className="max-w-md mx-auto">Navigate to Farmer Details to begin a new agricultural assessment sequence. Risk Engine and LLM modules are fully operational.</p>
          </CardContent>
        </Card>
      </div>
    </SidebarLayout>
  );
}

function StatCard({ title, value, icon: Icon, color, bg }: any) {
  return (
    <Card className="border-0 shadow-sm ring-1 ring-slate-200/50 overflow-hidden group hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg} ${color}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-slate-900 mb-1">{value}</h3>
          <p className="text-sm font-medium text-slate-500">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

import { LayoutDashboard as LayoutDashboardIcon } from 'lucide-react';
