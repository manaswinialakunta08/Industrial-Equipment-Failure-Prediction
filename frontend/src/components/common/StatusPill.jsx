import React from 'react';
import { CheckCircle2, AlertTriangle, AlertOctagon } from 'lucide-react';
import { getMachineTypeShort, getHealthTier } from '../../utils/formatters';

export function StatusPill({ isRisk, probability, size = 'md' }) {
  const tier = getHealthTier(isRisk, probability);

  const sizeClass = {
    sm: 'px-2.5 py-1 text-xs gap-1.5',
    md: 'px-3 py-1.5 text-xs gap-1.5',
    lg: 'px-4 py-2 text-sm gap-2',
  }[size];

  if (tier === 'high') {
    return (
      <span
        className={`inline-flex items-center font-semibold rounded-full bg-rose-50 text-rose-700 border border-rose-200/80 ${sizeClass}`}
      >
        <AlertOctagon className="w-3.5 h-3.5 text-rose-600 shrink-0" />
        <span>Needs Attention</span>
      </span>
    );
  }

  if (tier === 'attention') {
    return (
      <span
        className={`inline-flex items-center font-semibold rounded-full bg-amber-50 text-amber-800 border border-amber-200/90 ${sizeClass}`}
      >
        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
        <span>Needs Attention</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 ${sizeClass}`}
    >
      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
      <span>Good Condition</span>
    </span>
  );
}

export function MachineTypePill({ type }) {
  const styleMap = {
    L: 'bg-mistblue-50 text-mistblue-600 border-mistblue-200/70',
    M: 'bg-sage-50 text-sage-700 border-sage-200/80',
    H: 'bg-tealcalm-50 text-tealcalm-700 border-tealcalm-200/80',
  };
  const cls = styleMap[type] || 'bg-[#F2F5F3] text-[#4C5E60] border-[#DCE3DF]';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${cls}`}>
      {getMachineTypeShort(type)}
    </span>
  );
}
