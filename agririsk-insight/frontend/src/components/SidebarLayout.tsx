import { ShieldAlert, Users, LayoutDashboard, CloudRain, ThermometerIcon, Calculator, Banknote, CheckCircle, FileWarning } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { api } from '../services/api';

export function SidebarLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const employeeData = JSON.parse(localStorage.getItem("employeeData") || '{}');

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Farmer Details', path: '/farmer-entry', icon: Users },
    { name: 'Crop Assessment', path: '/crop-entry', icon: ThermometerIcon },
    { name: 'Weather Analysis', path: '/weather-analysis', icon: CloudRain },
    { name: 'Soil Analysis', path: '/soil-analysis', icon: ThermometerIcon },
    { name: 'Risk Analytics', path: '/risk-analysis', icon: Calculator },
    { name: 'Premium Quote', path: '/premium', icon: Banknote },
    { name: 'Policy Approval', path: '/approval', icon: CheckCircle },
    { name: 'Claims Verification', path: '/claims', icon: FileWarning },
  ];

  const handleLogout = () => {
    api.logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className="w-72 bg-[#1e293b] text-white flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-slate-700/50 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6 text-white"/>
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">AgriRisk Insight</h1>
            <p className="text-blue-400 text-xs font-medium uppercase tracking-wider">Officer Portal</p>
          </div>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </button>
            )
          })}
        </div>
        
        <div className="p-4 border-t border-slate-700/50">
          <div className="flex items-center gap-3 px-2 py-2 mb-2">
            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center">
              <span className="font-bold text-sm">{employeeData.name?.charAt(0) || 'U'}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{employeeData.name || 'Officer'}</p>
              <p className="text-xs text-slate-400 truncate">InsForge ID: #{employeeData.employee_id || '---'}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-slate-700/50"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-8 shadow-sm justify-between z-10 shrink-0">
          <h2 className="text-xl font-semibold text-slate-800">
            {navItems.find(i => location.pathname.startsWith(i.path))?.name || 'Portal'}
          </h2>
        </header>
        
        <div className="flex-1 overflow-auto bg-slate-50/50 p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
