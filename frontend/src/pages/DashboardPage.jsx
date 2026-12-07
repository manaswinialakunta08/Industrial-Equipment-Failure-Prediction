import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Activity,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import { Machine3DIllustration } from '../components/common/Machine3DIllustration';
import { StatCard } from '../components/common/StatCard';
import { StatusPill, MachineTypePill } from '../components/common/StatusPill';
import { formatPercentage, formatCheckDate } from '../utils/formatters';

export function DashboardPage({
  history = [],
  backendStatus,
  onNavigateToCheck,
  onRecheckMachine,
  onClearHistory,
}) {
  const totalChecked = history.length;
  const attentionCount = history.filter(
    (item) => Boolean(item?.result?.failure_risk_detected)
  ).length;
  const goodCount = totalChecked - attentionCount;
  const latestCheck = totalChecked > 0 ? history[0] : null;
  const recentItems = history.slice(0, 6);

  return (
    <div className="space-y-10 sm:space-y-12 animate-fade-slide-up">
      {/* Hero Section with 3D Machine Illustration */}
      <section className="relative overflow-hidden bg-white/85 backdrop-blur-sm border border-[#E6ECE7] rounded-[2rem] shadow-soft p-6 sm:p-10 lg:p-12">
        {/* Soft Background Ambient Accents */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sage-100/60 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-tealcalm-100/50 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy & CTA */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-50 border border-sage-200/70 text-sage-700 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
              <span>Preventive Equipment Wellness</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#1B2628] tracking-tight leading-[1.15]">
                Welcome to Machine Health Monitor
              </h1>
              <p className="text-base sm:text-lg text-[#5B6D6F] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Stay informed about your machines. Identify potential issues before they become bigger problems.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={onNavigateToCheck}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-sage-600 to-tealcalm-600 hover:from-sage-700 hover:to-tealcalm-700 text-white font-semibold text-sm shadow-float hover:shadow-soft-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Check Machine Health</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {latestCheck && (
                <button
                  type="button"
                  onClick={() => onRecheckMachine(latestCheck.input)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#F4F7F5] hover:bg-[#E9EFEA] text-[#324547] border border-[#DFE6E1] font-medium text-sm transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-sage-600" />
                  <span>Repeat Last Check</span>
                </button>
              )}
            </div>
          </div>

          {/* Right 3D Machine Illustration */}
          <div className="lg:col-span-6">
            <Machine3DIllustration
              latestCheck={latestCheck}
              backendOnline={backendStatus?.isOnline}
            />
          </div>
        </div>
      </section>

      {/* Four Summary Information Cards */}
      <section aria-label="Machine Health Summary">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <StatCard
            title="Machines Checked"
            value={totalChecked}
            subtitle={
              totalChecked === 0
                ? 'Ready for your first machine check'
                : 'Total checks completed in this session'
            }
            icon={Activity}
            accent="sage"
          />
          <StatCard
            title="Good Condition"
            value={goodCount}
            subtitle={
              totalChecked === 0
                ? 'No readings evaluated yet'
                : `${Math.round((goodCount / totalChecked) * 100)}% operating normally`
            }
            icon={CheckCircle2}
            accent="teal"
          />
          <StatCard
            title="Needs Attention"
            value={attentionCount}
            subtitle={
              attentionCount === 0
                ? 'No machines currently flagged'
                : 'Inspection recommended soon'
            }
            icon={AlertTriangle}
            accent={attentionCount > 0 ? 'amber' : 'blue'}
          />
          <StatCard
            title="Recent Checks"
            value={recentItems.length}
            subtitle={
              latestCheck
                ? `Last check: ${formatCheckDate(latestCheck.timestamp)}`
                : 'Checks appear here once submitted'
            }
            icon={Clock}
            accent="blue"
          />
        </div>
      </section>

      {/* Recent Machine Checks Section */}
      <section className="bg-white/90 backdrop-blur-xs rounded-[2rem] border border-[#E6ECE7] shadow-soft overflow-hidden">
        <div className="px-6 sm:px-8 py-6 border-b border-[#EEF2EF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E292B]">
              Recent Machine Checks
            </h2>
            <p className="text-sm text-[#66787A] mt-0.5">
              A clear log of your machine condition checks from this session.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {totalChecked > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-[#617375] hover:text-rose-700 hover:bg-rose-50 border border-[#E4EAE6] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            )}
            <button
              type="button"
              onClick={onNavigateToCheck}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200/80 transition-colors cursor-pointer"
            >
              <span>New Check</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {recentItems.length > 0 ? (
          <>
            {/* Desktop & Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAF8] border-b border-[#EDF1EE] text-xs font-semibold uppercase tracking-wider text-[#6D7F81]">
                    <th className="py-3.5 px-8">Machine Type</th>
                    <th className="py-3.5 px-6">Date</th>
                    <th className="py-3.5 px-6">Health Status</th>
                    <th className="py-3.5 px-6">Risk Percentage</th>
                    <th className="py-3.5 px-8 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F4F1] text-sm">
                  {recentItems.map((item) => {
                    const prob = item?.result?.failure_probability;
                    const isRisk = Boolean(item?.result?.failure_risk_detected);
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-[#FAFBF9] transition-colors"
                      >
                        <td className="py-4 px-8">
                          <MachineTypePill type={item?.input?.machine_type} />
                        </td>
                        <td className="py-4 px-6 text-[#5B6D6F] text-xs sm:text-sm">
                          {formatCheckDate(item.timestamp)}
                        </td>
                        <td className="py-4 px-6">
                          <StatusPill
                            isRisk={isRisk}
                            probability={prob}
                            size="sm"
                          />
                        </td>
                        <td className="py-4 px-6 font-semibold text-[#1E292B]">
                          {prob !== undefined && prob !== null
                            ? formatPercentage(prob)
                            : '--'}
                        </td>
                        <td className="py-4 px-8 text-right">
                          <button
                            type="button"
                            onClick={() => onRecheckMachine(item.input)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-sage-700 hover:text-sage-900 hover:underline cursor-pointer"
                          >
                            <span>Check Again</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List (No Horizontal Overflow) */}
            <div className="md:hidden divide-y divide-[#EFF3F0]">
              {recentItems.map((item) => {
                const prob = item?.result?.failure_probability;
                const isRisk = Boolean(item?.result?.failure_risk_detected);
                return (
                  <div key={item.id} className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <MachineTypePill type={item?.input?.machine_type} />
                      <StatusPill
                        isRisk={isRisk}
                        probability={prob}
                        size="sm"
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#617375]">
                      <span>{formatCheckDate(item.timestamp)}</span>
                      <span className="font-semibold text-[#1E292B]">
                        Risk:{' '}
                        {prob !== undefined && prob !== null
                          ? formatPercentage(prob)
                          : '--'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRecheckMachine(item.input)}
                      className="w-full py-2.5 rounded-xl bg-[#F4F7F5] hover:bg-[#E9EFEA] text-xs font-semibold text-sage-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Check Again with These Readings</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="px-6 py-14 text-center">
            <div className="w-14 h-14 rounded-2xl bg-sage-50 border border-sage-100 flex items-center justify-center mx-auto mb-4 text-sage-600">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="font-display text-base font-bold text-[#1E292B]">
              No machine checks yet
            </h3>
            <p className="text-sm text-[#67797B] max-w-md mx-auto mt-1.5 leading-relaxed">
              Check your first machine to see its condition status and risk percentage appear here.
            </p>
            <button
              type="button"
              onClick={onNavigateToCheck}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <span>Check Machine Health</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
