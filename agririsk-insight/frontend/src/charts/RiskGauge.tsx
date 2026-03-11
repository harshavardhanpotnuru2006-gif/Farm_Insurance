import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface GaugeProps {
  value: number;
}

export function RiskGauge({ value }: GaugeProps) {
  // We simulate a half-circle gauge using Recharts Pie
  // Data: current value, empty remaining
  const data = [
    { name: 'Risk', value: value },
    { name: 'Empty', value: 100 - value },
  ];

  let color = '#22c55e'; // Green for low risk
  if (value > 30) color = '#f59e0b'; // Amber for medium
  if (value > 60) color = '#ef4444'; // Red for high

  return (
    <div className="relative h-48 w-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="100%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
          >
            <Cell fill={color} />
            <Cell fill="#f1f5f9" /> {/* Background track */}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute bottom-0 text-center w-full">
        <span className="text-4xl font-bold" style={{ color }}>{Math.round(value)}</span>
        <span className="text-surface-500 text-sm block">out of 100</span>
      </div>
    </div>
  );
}
