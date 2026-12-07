import React, { useState, useRef } from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';
import homeMachineImg from '../../assets/home-machine.jpg';

const DEFAULT_TILT = { x: 4, y: -6 };

export function HomeHeroIllustration({ latestCheck, backendOnline }) {
  const [tilt, setTilt] = useState(DEFAULT_TILT);
  const [isHovering, setIsHovering] = useState(false);
  const stageRef = useRef(null);

  const hasLatest = Boolean(latestCheck);
  const isRisk = Boolean(latestCheck?.result?.failure_risk_detected);

  const coreColor = !hasLatest
    ? '#5C8F73'
    : isRisk
    ? '#D98B2B'
    : '#429B72';

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-py * 12).toFixed(2)),
      y: Number((px * 14).toFixed(2)),
    });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setTilt(DEFAULT_TILT);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[540px] mx-auto py-4 sm:py-8 px-2 sm:px-6 select-none perspective-stage"
    >
      {/* Soft Ambient Aura behind 3D Stage */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full blur-3xl opacity-45 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(92,143,115,0.28) 0%, rgba(98,167,169,0.18) 54%, transparent 78%)',
        }}
      />

      {/* Interactive 3D Transform Wrapper */}
      <div
        className="relative preserve-3d transition-transform ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transitionDuration: isHovering ? '140ms' : '650ms',
        }}
      >
        {/* Back Drop-Shadow Layer in Z-Space */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-4 rounded-[2.25rem] bg-[#1D352E]/12 blur-2xl pointer-events-none"
          style={{ transform: 'translateZ(-38px) translateY(20px) scale(0.94)' }}
        />

        {/* Lower 3D Pedestal Rim giving Physical Slab Depth */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-x-3 -bottom-2.5 top-4 rounded-[2.1rem] bg-gradient-to-br from-[#DCE6E0] via-[#C8D7CE] to-[#B7C9BF] border border-white/70 pointer-events-none"
          style={{ transform: 'translateZ(-16px) translateY(8px)' }}
        />

        {/* Small Floating 3D Geometric Orbs in Z-Space */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -top-3 left-10 w-8 h-8 rounded-full bg-gradient-to-br from-white via-sage-100 to-sage-300 border border-white shadow-float animate-float-slow pointer-events-none"
          style={{ transform: 'translateZ(46px)' }}
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-10 -right-2 w-10 h-10 rounded-full border-2 border-tealcalm-300/60 bg-white/40 backdrop-blur-xs shadow-soft animate-float-delayed pointer-events-none"
          style={{ transform: 'translateZ(54px)' }}
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -bottom-3 right-12 w-6 h-6 rounded-lg rotate-12 bg-gradient-to-br from-white to-mistblue-100 border border-white shadow-soft animate-float-gentle pointer-events-none"
          style={{ transform: 'translateZ(42px)' }}
        />

        {/* Main 3D Machine Image Card */}
        <div
          className="relative overflow-hidden rounded-[2rem] bg-white border border-white/95 shadow-[0_28px_60px_-16px_rgba(30,56,48,0.18)]"
          style={{ transform: 'translateZ(12px)' }}
        >
          <img
            src={homeMachineImg}
            alt="3D industrial machine system with smart production monitoring display"
            className="w-full h-auto block object-cover aspect-square scale-[1.03]"
            loading="eager"
          />

          {/* Subtle Glass Sheen & Edge Vignette for Seamless 3D Depth */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${50 + tilt.y * 2}% ${
                45 - tilt.x * 2
              }%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%), linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(235,242,238,0.14) 100%)`,
            }}
          />
        </div>

        {/* Floating Card 1: Machine Health Status Card (Elevated in 3D Z-Space) */}
        <div
          className="mt-3 sm:mt-0 sm:absolute sm:top-4 sm:-left-4 z-20"
          style={{ transform: 'translateZ(62px)' }}
        >
          <div className="bg-white/90 backdrop-blur-md border border-white shadow-float rounded-2xl px-4 py-3 flex items-center gap-3 max-w-[235px] mx-auto sm:mx-0 animate-float-delayed">
            <div className="w-9 h-9 rounded-xl bg-sage-50 border border-sage-100 text-sage-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#6B7D7F]">
                Machine Health Status
              </div>
              <div className="text-xs font-bold text-[#1E292B] flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: coreColor }}
                />
                <span className="truncate">
                  {hasLatest
                    ? isRisk
                      ? 'Attention Flagged'
                      : 'Healthy Condition'
                    : backendOnline
                    ? 'Monitor Active'
                    : 'Ready to Check'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Card 2: Good Condition & Needs Attention Indicators */}
        <div
          className="mt-2.5 sm:mt-0 sm:absolute sm:top-16 sm:-right-4 z-20"
          style={{ transform: 'translateZ(72px)' }}
        >
          <div className="bg-white/90 backdrop-blur-md border border-white shadow-float rounded-2xl px-4 py-3 space-y-2 max-w-[215px] mx-auto sm:mx-0 animate-float-slow">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              </span>
              <span>Good Condition</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
              <span className="w-5 h-5 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-3 h-3 text-amber-600" />
              </span>
              <span>Needs Attention</span>
            </div>
          </div>
        </div>

        {/* Floating Card 3: Small Floating Data Visualization Element */}
        <div
          className="mt-2.5 sm:mt-0 sm:absolute sm:bottom-5 sm:-left-2 z-20"
          style={{ transform: 'translateZ(54px)' }}
        >
          <div className="bg-white/90 backdrop-blur-md border border-white shadow-float rounded-2xl px-4 py-3 flex items-center gap-3.5 max-w-[235px] mx-auto sm:mx-0 animate-float-gentle">
            <div className="w-9 h-9 rounded-xl bg-tealcalm-50 border border-tealcalm-100 text-tealcalm-600 flex items-center justify-center shrink-0">
              <Activity className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-medium text-[#6B7D7F]">
                Live Sensor Pulse
              </div>
              <div className="mt-1 flex items-end gap-1 h-4" aria-hidden="true">
                <span className="w-1.5 h-2 rounded-full bg-sage-300" />
                <span className="w-1.5 h-3.5 rounded-full bg-sage-400" />
                <span className="w-1.5 h-2.5 rounded-full bg-tealcalm-400" />
                <span className="w-1.5 h-4 rounded-full bg-sage-500" />
                <span className="w-1.5 h-3 rounded-full bg-mistblue-400" />
                <span className="w-1.5 h-3.5 rounded-full bg-tealcalm-500" />
                <span className="w-1.5 h-2 rounded-full bg-sage-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
