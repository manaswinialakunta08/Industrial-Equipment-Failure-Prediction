import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  RotateCcw,
  Lightbulb,
} from 'lucide-react';
import { StatusPill } from './StatusPill';
import { formatPercentage, getMachineTypeLabel, getHealthTier } from '../../utils/formatters';

function buildRecommendations(isRisk, input) {
  if (!isRisk) {
    return [
      'Continue your regular monitoring and scheduled preventive checks.',
      'Keep tracking tool wear minutes so parts are replaced on schedule.',
    ];
  }

  const tips = [
    'Schedule a physical inspection before running an extended production cycle.',
  ];

  if (Number(input.tool_wear) >= 200) {
    tips.push('Inspect the cutting tool for wear and consider replacing it soon.');
  }
  if (Number(input.torque) >= 50) {
    tips.push('Check mechanical load and torque alignment to reduce strain.');
  }
  if (Number(input.process_temperature) - Number(input.air_temperature) <= 8.5 || Number(input.process_temperature) >= 312) {
    tips.push('Verify cooling and airflow around the work chamber.');
  }
  if (tips.length === 1) {
    tips.push('Review operating load, temperature balance, and tool condition together.');
  }

  return tips;
}

export function HealthResultPanel({ result, input, onCheckAnother }) {
  if (!result || !input) return null;

  const isRisk = Boolean(result.failure_risk_detected);
  const probability = result.failure_probability;
  const hasProbability =
    probability !== undefined && probability !== null && !Number.isNaN(Number(probability));
  const riskPctNumber = hasProbability
    ? Math.min(100, Math.max(0, Number(probability) * 100))
    : null;

  const tier = getHealthTier(isRisk, probability);
  const recommendations = buildRecommendations(isRisk, input);

  const theme = {
    good: {
      cardBg: 'bg-gradient-to-br from-emerald-50/80 via-white to-sage-50/70 border-emerald-200/80',
      iconBg: 'bg-emerald-600 text-white',
      headlineColor: 'text-emerald-950',
      scoreColor: 'text-emerald-700',
      barColor: 'bg-gradient-to-r from-emerald-400 to-sage-500',
      Icon: CheckCircle2,
      headline: 'Your machine is in good condition.',
      subline: 'Your readings fall within a healthy operating range with no immediate warning signs.',
    },
    attention: {
      cardBg: 'bg-gradient-to-br from-amber-50/80 via-white to-orange-50/40 border-amber-200/90',
      iconBg: 'bg-amber-500 text-white',
      headlineColor: 'text-amber-950',
      scoreColor: 'text-amber-700',
      barColor: 'bg-gradient-to-r from-amber-400 to-amber-500',
      Icon: AlertTriangle,
      headline: 'Your machine may need attention.',
      subline: 'The current readings show elevated strain that warrants a closer check.',
    },
    high: {
      cardBg: 'bg-gradient-to-br from-rose-50/85 via-white to-amber-50/40 border-rose-200/90',
      iconBg: 'bg-rose-600 text-white',
      headlineColor: 'text-rose-950',
      scoreColor: 'text-rose-700',
      barColor: 'bg-gradient-to-r from-amber-500 to-rose-600',
      Icon: AlertOctagon,
      headline: 'Your machine may need attention.',
      subline: 'High risk indicators were detected from these readings. Prompt inspection is advised.',
    },
  }[tier];

  const Icon = theme.Icon;

  const details = [
    { label: 'Machine Type', value: getMachineTypeLabel(input.machine_type) },
    { label: 'Air Temperature', value: `${input.air_temperature} K` },
    { label: 'Process Temperature', value: `${input.process_temperature} K` },
    { label: 'Rotational Speed', value: `${input.rotational_speed} RPM` },
    { label: 'Torque', value: `${input.torque} Nm` },
    { label: 'Tool Wear', value: `${input.tool_wear} min` },
  ];

  return (
    <section
      aria-live="polite"
      className={`rounded-[2rem] border shadow-soft-lg p-6 sm:p-8 lg:p-10 space-y-7 animate-fade-slide-up ${theme.cardBg}`}
    >
      {/* Top Result Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E3E9E5]">
        <div className="flex items-start sm:items-center gap-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm shrink-0 ${theme.iconBg}`}
          >
            <Icon className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <StatusPill isRisk={isRisk} probability={probability} size="sm" />
            <h2 className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${theme.headlineColor}`}>
              {theme.headline}
            </h2>
            <p className="text-sm text-[#586A6C]">{theme.subline}</p>
          </div>
        </div>

        {hasProbability && (
          <div className="bg-white/90 border border-[#E6ECE7] rounded-2xl px-6 py-4 text-left md:text-right shrink-0 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#728486]">
              Estimated Risk
            </div>
            <div className={`font-display text-3xl sm:text-4xl font-bold mt-1 ${theme.scoreColor}`}>
              {formatPercentage(probability)}
            </div>
          </div>
        )}
      </div>

      {/* Risk Progress Indicator */}
      {riskPctNumber !== null && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-medium text-[#5F7173]">
            <span>Low Risk</span>
            <span>Risk Level Indicator</span>
            <span>High Risk</span>
          </div>
          <div className="w-full h-3.5 rounded-full bg-white/90 border border-[#E2E8E4] overflow-hidden p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${theme.barColor}`}
              style={{ width: `${riskPctNumber}%` }}
            />
          </div>
        </div>
      )}

      {/* Machine Details + Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Machine Details */}
        <div className="lg:col-span-7 bg-white/90 border border-[#E6ECE7] rounded-2xl p-5 sm:p-6 shadow-xs">
          <h3 className="font-display text-sm font-bold text-[#1E292B] mb-4">
            Checked Machine Details
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {details.map((item) => (
              <div
                key={item.label}
                className="p-3 rounded-xl bg-[#F8FAF8] border border-[#EDF1EE]"
              >
                <span className="block text-[11px] font-medium text-[#728486]">
                  {item.label}
                </span>
                <span className="mt-1 block text-xs sm:text-sm font-semibold text-[#1E292B]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Simple Recommendations */}
        <div className="lg:col-span-5 bg-white/90 border border-[#E6ECE7] rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-sage-50 border border-sage-100 flex items-center justify-center text-sage-700">
                <Lightbulb className="w-4 h-4" />
              </div>
              <h3 className="font-display text-sm font-bold text-[#1E292B]">
                Recommended Next Steps
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-[#4D5F61]">
              {recommendations.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage-500 mt-2 shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={onCheckAnother}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F3F6F4] hover:bg-[#E8EEEA] text-[#243638] border border-[#DCE4DF] text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-sage-700" />
            <span>Check Another Machine</span>
          </button>
        </div>
      </div>
    </section>
  );
}
