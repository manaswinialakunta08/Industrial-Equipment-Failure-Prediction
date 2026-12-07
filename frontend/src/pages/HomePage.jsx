import React from 'react';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { HomeHeroIllustration } from '../components/common/HomeHeroIllustration';
import { Step3DIllustration } from '../components/common/Step3DIllustration';

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    badge: 'Step 1',
    title: 'Enter Machine Details',
    description:
      'Provide your machine type, air temperature, process temperature, rotational speed, torque, and tool wear information.',
  },
  {
    step: 2,
    badge: 'Step 2',
    title: 'Analyze Machine Health',
    description:
      'Our prediction system analyzes the information to identify potential machine failure risks.',
  },
  {
    step: 3,
    badge: 'Step 3',
    title: 'View Your Results',
    description:
      'Receive a clear prediction showing whether your machine is in good condition or may need attention.',
  },
];

export function HomePage({
  latestCheck,
  backendStatus,
  onNavigateToCheck,
  onNavigateToDashboard,
}) {
  return (
    <div className="space-y-14 sm:space-y-20 animate-fade-slide-up">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-white/85 backdrop-blur-sm border border-[#E6ECE7] rounded-[2rem] shadow-soft p-6 sm:p-10 lg:p-14">
        <div
          aria-hidden="true"
          className="absolute -top-28 -right-24 w-80 h-80 rounded-full bg-sage-100/65 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-tealcalm-100/55 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-50 border border-sage-200/80 text-sage-700 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
              <span>Machine Health Monitor</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#1B2628] tracking-tight leading-[1.13]">
                Keep Your Machines Healthy. Prevent Unexpected Failures.
              </h1>
              <p className="text-base sm:text-lg text-[#586A6C] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Monitor machine health, identify potential risks, and make informed maintenance decisions using our machine health prediction system.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                type="button"
                onClick={onNavigateToCheck}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-sage-600 to-tealcalm-600 hover:from-sage-700 hover:to-tealcalm-700 text-white font-semibold text-sm shadow-float hover:shadow-soft-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Check Machine Health</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onNavigateToDashboard}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#F4F7F5] hover:bg-[#E8EFEA] text-[#2B3D3F] border border-[#DCE4DF] font-semibold text-sm transition-all duration-200 cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4 text-sage-600" />
                <span>Explore Dashboard</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HomeHeroIllustration
              latestCheck={latestCheck}
              backendOnline={backendStatus?.isOnline}
            />
          </div>
        </div>
      </section>

      {/* 2. How It Works Section */}
      <section aria-labelledby="how-it-works-heading" className="space-y-8 sm:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3 px-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-tealcalm-50 border border-tealcalm-200/70 text-tealcalm-700 text-xs font-semibold">
            Simple Workflow
          </span>
          <h2
            id="how-it-works-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1B2628] tracking-tight"
          >
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-[#5E7072] leading-relaxed">
            Understand your equipment condition in three simple steps without complex setup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="group bg-white/90 backdrop-blur-xs rounded-[2rem] border border-[#E6ECE7] shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300 p-7 flex flex-col items-center text-center"
            >
              <div className="w-full py-2 mb-4 rounded-2xl bg-[#F7FAF8] border border-[#EDF2EE]">
                <Step3DIllustration step={item.step} />
              </div>

              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-sage-50 text-sage-700 border border-sage-200/70 mb-3">
                {item.badge}
              </span>

              <h3 className="font-display text-lg font-bold text-[#1E292B]">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm text-[#5D6F71] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Final CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sage-600 via-sage-700 to-tealcalm-700 rounded-[2rem] shadow-soft-lg p-8 sm:p-12 lg:p-14 text-center text-white">
        <div
          aria-hidden="true"
          className="absolute -top-20 -left-16 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-tealcalm-300/20 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            Ready to Check Your Machine's Health?
          </h2>
          <p className="text-sm sm:text-base text-sage-50/90 leading-relaxed">
            Start a machine health check and get your prediction in seconds.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onNavigateToCheck}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white text-sage-800 hover:bg-sage-50 font-semibold text-sm shadow-float hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <span>Check Machine Health</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
