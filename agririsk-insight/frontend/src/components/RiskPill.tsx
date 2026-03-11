import { cn } from './Card';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

interface RiskPillProps {
  score: number;
  className?: string;
  showIcon?: boolean;
}

export function RiskPill({ score, className, showIcon = true }: RiskPillProps) {
  let colorClass = 'bg-surface-100 text-surface-700 border-surface-200';
  let label = 'Unknown';
  let Icon = null;

  if (score <= 30) {
    colorClass = 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-emerald-100/50';
    label = 'Low Risk';
    Icon = CheckCircle2;
  } else if (score <= 60) {
    colorClass = 'bg-amber-50 text-amber-700 border-amber-200 shadow-amber-100/50';
    label = 'Medium Risk';
    Icon = AlertTriangle;
  } else {
    colorClass = 'bg-red-50 text-red-700 border-red-200 shadow-red-100/50';
    label = 'High Risk';
    Icon = AlertCircle;
  }

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border shadow-sm transition-colors",
      colorClass,
      className
    )}>
      {showIcon && Icon && <Icon className="w-4 h-4" />}
      {label}
    </div>
  );
}
