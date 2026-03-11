import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { FactorIndicator } from '../services/api';

interface FactorChartProps {
  factors: Record<string, FactorIndicator>;
}

export function FactorChart({ factors }: FactorChartProps) {
  const data = Object.entries(factors).map(([key, indicator]) => ({
    name: key.replace(' Reliability', '').replace(' Exposure', ''),
    contribution: Number(indicator.contribution.toFixed(1)),
    maxScore: key === 'Soil Health' || key === 'Crop Selection' ? 25 : key === 'Climate Exposure' ? 30 : 20,
  }));

  // Helper for dynamic bar colors based on contribution relative to max possible points
  const getColor = (contribution: number, maxScore: number) => {
    const ratio = contribution / maxScore;
    if (ratio > 0.7) return '#ef4444'; // Red
    if (ratio > 0.4) return '#f59e0b'; // Amber
    return '#22c55e'; // Green
  };

  return (
    <div className="h-64 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
          <XAxis type="number" domain={[0, 30]} tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
          <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#475569', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Bar dataKey="contribution" radius={[0, 4, 4, 0]} barSize={24}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.contribution, entry.maxScore)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
