import { SidebarLayout } from '../components/SidebarLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { CloudRain, ThermometerSun } from 'lucide-react';

const mockWeatherData = [
  { month: 'Jan', rainfall: 45, expected: 50, temp: 22, avgTemp: 21 },
  { month: 'Feb', rainfall: 30, expected: 40, temp: 24, avgTemp: 23 },
  { month: 'Mar', rainfall: 20, expected: 30, temp: 28, avgTemp: 27 },
  { month: 'Apr', rainfall: 10, expected: 20, temp: 32, avgTemp: 31 },
  { month: 'May', rainfall: 15, expected: 25, temp: 35, avgTemp: 33 },
  { month: 'Jun', rainfall: 120, expected: 150, temp: 31, avgTemp: 30 },
  { month: 'Jul', rainfall: 250, expected: 280, temp: 28, avgTemp: 28 },
];

export function WeatherAnalysis() {
  return (
    <SidebarLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Weather & Climate Analysis</h1>
        <p className="text-slate-500">Historical deviation vectors and temperature anomalies for the selected region.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/50">
           <CardContent className="p-6 flex items-center gap-4">
             <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600"><CloudRain className="w-6 h-6"/></div>
             <div><p className="text-sm font-medium text-slate-500">Rainfall Deviation</p><h3 className="text-2xl font-bold text-slate-900">-14.2%</h3></div>
           </CardContent>
        </Card>
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/50">
           <CardContent className="p-6 flex items-center gap-4">
             <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600"><ThermometerSun className="w-6 h-6"/></div>
             <div><p className="text-sm font-medium text-slate-500">Temp Anomaly</p><h3 className="text-2xl font-bold text-slate-900">+1.8°C</h3></div>
           </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <Card className="border-0 shadow-lg ring-1 ring-slate-200/50">
          <CardHeader className="border-b border-slate-100 bg-white pb-4 pt-6 px-6">
            <CardTitle>Rainfall vs Expected (mm)</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockWeatherData}>
                <defs>
                  <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="rainfall" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRain)" name="Actual Rainfall" />
                <Area type="monotone" dataKey="expected" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" fill="none" name="Expected Avg" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg ring-1 ring-slate-200/50">
          <CardHeader className="border-b border-slate-100 bg-white pb-4 pt-6 px-6">
            <CardTitle>Temperature Anomalies (°C)</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockWeatherData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={3} dot={{r: 4, fill: '#f59e0b', strokeWidth: 0}} name="Recorded Temp" />
                <Line type="monotone" dataKey="avgTemp" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Historical Avg" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </SidebarLayout>
  );
}
