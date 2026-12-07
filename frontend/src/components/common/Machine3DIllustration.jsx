import React from 'react';
import { CheckCircle2, AlertTriangle, Activity, Thermometer } from 'lucide-react';
import { formatPercentage, getMachineTypeShort } from '../../utils/formatters';

export function Machine3DIllustration({ latestCheck, backendOnline }) {
  const hasLatest = Boolean(latestCheck);
  const isRisk = latestCheck?.result?.failure_risk_detected;
  const prob = latestCheck?.result?.failure_probability;

  // Determine glowing health color state
  const glowColor = !hasLatest
    ? '#5C8F73' // Calm sage when idle/ready
    : isRisk
    ? prob >= 0.7
      ? '#DC5252'
      : '#D98B2B'
    : '#429B72';

  const statusLabel = !hasLatest
    ? 'Ready for Check'
    : isRisk
    ? 'Needs Attention'
    : 'Good Condition';

  return (
    <div className="relative w-full max-w-[520px] mx-auto py-4 sm:py-6 select-none">
      {/* Soft Ambient Aura behind Machine */}
      <div
        className="absolute inset-8 rounded-full blur-3xl opacity-35 pointer-events-none transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glowColor}44 0%, #62A7A922 50%, transparent 75%)`,
        }}
      />

      {/* Small Floating Geometric Objects */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-8 left-8 w-8 h-8 rounded-full bg-gradient-to-br from-sage-200/80 to-tealcalm-200/50 border border-white/80 shadow-soft animate-float-slow pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute bottom-14 left-6 w-6 h-6 rounded-lg rotate-12 bg-gradient-to-br from-mistblue-100/90 to-white/70 border border-white/90 shadow-soft animate-float-gentle pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-16 right-10 w-10 h-10 rounded-full border-2 border-sage-300/45 bg-white/30 backdrop-blur-xs animate-float-delayed pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute bottom-10 right-12 w-5 h-5 rounded-full bg-tealcalm-300/45 border border-white/70 animate-float-slow pointer-events-none"
      />

      {/* Central 3D Precision Machine Illustration (Isometric Architectural SVG) */}
      <div className="relative z-10 flex items-center justify-center animate-float-slow">
        <svg
          viewBox="0 0 420 350"
          className="w-full max-w-[380px] sm:max-w-[420px] h-auto drop-shadow-[0_24px_38px_rgba(32,56,48,0.12)]"
          role="img"
          aria-label="3D precision industrial machine illustration"
        >
          <defs>
            <linearGradient id="baseTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EBF0EC" />
            </linearGradient>
            <linearGradient id="baseLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCE5DF" />
              <stop offset="100%" stopColor="#C3D1C8" />
            </linearGradient>
            <linearGradient id="baseRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CCD8D1" />
              <stop offset="100%" stopColor="#B0C2B8" />
            </linearGradient>
            <linearGradient id="bodyTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F1F5F3" />
            </linearGradient>
            <linearGradient id="bodyLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6ECE8" />
              <stop offset="100%" stopColor="#CFDAD3" />
            </linearGradient>
            <linearGradient id="bodyRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D3DFD8" />
              <stop offset="100%" stopColor="#BACAC1" />
            </linearGradient>
            <linearGradient id="chamberGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E3F2F1" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#C2DFDF" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="sageAccent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#669A7E" />
              <stop offset="100%" stopColor="#3B797B" />
            </linearGradient>
            <linearGradient id="steelCylinder" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#94A8A4" />
              <stop offset="38%" stopColor="#E8F0EE" />
              <stop offset="70%" stopColor="#B7C8C3" />
              <stop offset="100%" stopColor="#839995" />
            </linearGradient>
            <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#264038" stopOpacity="0.18" />
              <stop offset="70%" stopColor="#264038" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#264038" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="healthGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={glowColor} stopOpacity="0.65" />
              <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft Ground Elliptical Shadow */}
          <ellipse cx="210" cy="306" rx="145" ry="30" fill="url(#floorShadow)" />

          {/* Lower Isometric Pedestal */}
          <g>
            {/* Top face */}
            <polygon
              points="210,204 334,252 210,300 86,252"
              fill="url(#baseTop)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            {/* Left face */}
            <polygon
              points="86,252 210,300 210,318 86,270"
              fill="url(#baseLeft)"
            />
            {/* Right face */}
            <polygon
              points="210,300 334,252 334,270 210,318"
              fill="url(#baseRight)"
            />
            {/* Sage trim strip on pedestal */}
            <polygon
              points="96,262 210,306 210,310 96,266"
              fill="#5C8F73"
              opacity="0.7"
            />
            <polygon
              points="210,306 324,262 324,266 210,310"
              fill="#3F787A"
              opacity="0.7"
            />
          </g>

          {/* Main CNC / Precision Machine Enclosure */}
          <g>
            {/* Left Cabinet Side */}
            <polygon
              points="106,136 206,175 206,274 106,235"
              fill="url(#bodyLeft)"
            />
            {/* Right Cabinet Side */}
            <polygon
              points="206,175 312,134 312,233 206,274"
              fill="url(#bodyRight)"
            />
            {/* Cabinet Top Roof */}
            <polygon
              points="212,95 312,134 206,175 106,136"
              fill="url(#bodyTop)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />

            {/* Top Acoustic / Cooling Vents */}
            <g stroke="#B8C8BF" strokeWidth="2.5" strokeLinecap="round">
              <line x1="170" y1="124" x2="215" y2="107" />
              <line x1="184" y1="130" x2="229" y2="113" />
              <line x1="198" y1="136" x2="243" y2="119" />
            </g>

            {/* Front-Left Glass Chamber Frame */}
            <polygon
              points="120,152 192,180 192,248 120,220"
              fill="#2D4546"
              opacity="0.88"
            />
            <polygon
              points="124,156 188,181 188,242 124,217"
              fill="url(#chamberGlass)"
            />

            {/* Glowing Health Core & Rotating Precision Spindle Inside Chamber */}
            <circle cx="156" cy="199" r="24" fill="url(#healthGlow)" className="animate-pulse-ring" />
            <rect
              x="149"
              y="163"
              width="14"
              height="30"
              rx="3"
              fill="url(#steelCylinder)"
            />
            {/* Precision Rotor Ring */}
            <g className="animate-rotor-spin">
              <ellipse
                cx="156"
                cy="201"
                rx="16"
                ry="16"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                opacity="0.9"
              />
              <circle cx="156" cy="201" r="7" fill={glowColor} />
              <circle cx="156" cy="201" r="3" fill="#FFFFFF" />
            </g>
            {/* Worktable inside chamber */}
            <polygon
              points="128,217 158,205 184,215 154,227"
              fill="#9CB2AC"
            />

            {/* Right Panel Control Interface */}
            <polygon
              points="222,181 296,152 296,216 222,245"
              fill="#F7FAF8"
              stroke="#DCE5DF"
              strokeWidth="1.2"
            />
            {/* Soft Mini Screen on Right Side */}
            <polygon
              points="232,188 286,167 286,192 232,213"
              fill="#273D3E"
            />
            {/* Mini Screen Health Wave */}
            <polyline
              points="238,202 248,198 254,187 262,199 268,188 280,183"
              fill="none"
              stroke={glowColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Indicator Dots below Screen */}
            <circle cx="241" cy="224" r="3" fill={glowColor} />
            <circle cx="254" cy="219" r="3" fill="#9BB6AE" />
            <circle cx="267" cy="214" r="3" fill="#9BB6AE" />

            {/* Top Precision Sensor Module Cap */}
            <g>
              <polygon
                points="212,72 252,88 212,104 172,88"
                fill="url(#sageAccent)"
              />
              <polygon
                points="172,88 212,104 212,118 172,102"
                fill="#47765E"
              />
              <polygon
                points="212,104 252,88 252,102 212,118"
                fill="#35686A"
              />
              {/* Top Glowing Beacon Ring */}
              <ellipse
                cx="212"
                cy="86"
                rx="13"
                ry="6"
                fill="#FFFFFF"
                fillOpacity="0.28"
              />
              <ellipse
                cx="212"
                cy="85"
                rx="6"
                ry="3"
                fill={glowColor}
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Floating Status Card 1: Machine Health Status */}
      <div className="mt-2 sm:mt-0 sm:absolute sm:top-4 sm:left-0 z-20 animate-float-delayed">
        <div className="bg-white/85 backdrop-blur-md border border-white/90 shadow-float rounded-2xl px-4 py-3 flex items-center gap-3 max-w-[230px] mx-auto sm:mx-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${glowColor}1A`, color: glowColor }}
          >
            {isRisk ? (
              <AlertTriangle className="w-4 h-4" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-[#6B7D7F]">
              {hasLatest ? 'Latest Check' : 'Monitor Status'}
            </div>
            <div className="text-xs font-bold text-[#1E292B] flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: glowColor }}
              />
              <span className="truncate">{statusLabel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Status Card 2: Sensor Readings / Inputs */}
      <div className="mt-2.5 sm:mt-0 sm:absolute sm:top-12 sm:right-0 z-20 animate-float-slow">
        <div className="bg-white/85 backdrop-blur-md border border-white/90 shadow-float rounded-2xl px-4 py-3 flex items-center gap-3 max-w-[235px] mx-auto sm:mx-0">
          <div className="w-9 h-9 rounded-xl bg-tealcalm-50 text-tealcalm-600 flex items-center justify-center shrink-0">
            <Thermometer className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-[#6B7D7F]">
              {hasLatest ? getMachineTypeShort(latestCheck.input.machine_type) : 'Machine Readings'}
            </div>
            <div className="text-xs font-bold text-[#1E292B] truncate">
              {hasLatest
                ? `${latestCheck.input.process_temperature} K · ${latestCheck.input.rotational_speed} RPM`
                : '6 Key Parameters'}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Status Card 3: Connection / Risk Percentage */}
      <div className="mt-2.5 sm:mt-0 sm:absolute sm:bottom-4 sm:right-6 z-20 animate-float-gentle">
        <div className="bg-white/85 backdrop-blur-md border border-white/90 shadow-float rounded-2xl px-4 py-3 flex items-center gap-3 max-w-[230px] mx-auto sm:mx-0">
          <div className="w-9 h-9 rounded-xl bg-mistblue-50 text-mistblue-600 flex items-center justify-center shrink-0">
            <Activity className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-[#6B7D7F]">
              {hasLatest ? 'Estimated Risk' : 'Live Prediction'}
            </div>
            <div className="text-xs font-bold text-[#1E292B] truncate">
              {hasLatest
                ? `${formatPercentage(prob)} Risk Level`
                : backendOnline
                ? 'Connected & Ready'
                : 'Waiting for Service'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
