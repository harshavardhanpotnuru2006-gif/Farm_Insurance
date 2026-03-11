import { LayoutDashboard, ShieldAlert, Activity, FileCheck, Menu, User } from 'lucide-react';

export function Layout({ 
  children,
  activeTab = 'dashboard',
  onTabChange
}: { 
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}) {
  return (
    <div className="min-h-screen bg-surface-50 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-surface-900 text-surface-50 p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-10 text-primary-500 font-bold text-xl">
          <ShieldAlert className="w-8 h-8"/>
          <span>AgriRisk Insight</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => onTabChange?.('input')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${activeTab === 'input' ? 'bg-surface-800 text-white' : 'text-surface-400 hover:text-white hover:bg-surface-800'}`}
          >
            <LayoutDashboard className={`w-5 h-5 ${activeTab === 'input' ? 'text-primary-500' : ''}`} />
            Input Dashboard
          </button>
          <button 
            onClick={() => onTabChange?.('reports')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${activeTab === 'reports' ? 'bg-surface-800 text-white' : 'text-surface-400 hover:text-white hover:bg-surface-800'}`}
          >
            <FileCheck className={`w-5 h-5 ${activeTab === 'reports' ? 'text-primary-500' : ''}`} />
            Risk Reports
          </button>
        </nav>
        
        <div className="mt-auto border-t border-surface-800 pt-6">
          <div className="flex items-center justify-between group cursor-pointer hover:bg-surface-800 p-2 rounded-lg transition-colors">
            <div className="flex items-center gap-3 text-surface-400">
              <User className="w-8 h-8 p-1 bg-surface-700/50 rounded-full text-white" />
              <div className="text-sm">
                <p className="text-white font-medium">Admin User</p>
                <p>Risk Analyst</p>
              </div>
            </div>
            <button 
              onClick={() => onTabChange?.('logout')}
              className="text-surface-500 hover:text-red-400 text-xs font-bold uppercase tracking-wider px-2 py-1 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>
      
      <main className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 border-b border-surface-200 bg-white flex items-center px-8 justify-between sticky top-0 z-10 shadow-sm">
          <h1 className="text-xl font-semibold text-surface-900">Farm Risk Assessment</h1>
          <button className="md:hidden p-2 text-surface-600">
            <Menu className="w-6 h-6" />
          </button>
        </header>
        
        <div className="flex-1 p-6 md:p-8 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
