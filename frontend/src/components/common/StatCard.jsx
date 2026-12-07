import React from 'react';

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'sage',
}) {
  const accentStyles = {
    sage: 'bg-sage-50 text-sage-700 border-sage-100',
    teal: 'bg-tealcalm-50 text-tealcalm-700 border-tealcalm-100',
    blue: 'bg-mistblue-50 text-mistblue-600 border-mistblue-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
    rose: 'bg-rose-50 text-rose-700 border-rose-100',
  }[accent] || 'bg-sage-50 text-sage-700 border-sage-100';

  return (
    <div className="group bg-white/90 backdrop-blur-xs rounded-3xl border border-[#E7ECE8] p-6 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all duration-300">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#728385]">
            {title}
          </p>
          <p className="mt-2.5 font-display text-3xl font-bold text-[#1E292B] tracking-tight">
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${accentStyles}`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {subtitle && (
        <p className="mt-3 text-xs text-[#6B7D7F] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
