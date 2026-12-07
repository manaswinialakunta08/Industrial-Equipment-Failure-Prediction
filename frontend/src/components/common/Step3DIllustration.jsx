import React from 'react';

export function Step3DIllustration({ step }) {
  if (step === 1) {
    return (
      <svg
        viewBox="0 0 180 130"
        className="w-40 h-28 mx-auto drop-shadow-[0_14px_22px_rgba(38,64,56,0.10)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="s1Top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EAF2ED" />
          </linearGradient>
          <linearGradient id="s1Accent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#659A7D" />
            <stop offset="100%" stopColor="#3B797B" />
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="114" rx="58" ry="10" fill="#2A443C" fillOpacity="0.1" />
        {/* Isometric Console Base */}
        <polygon points="90,26 150,52 90,78 30,52" fill="url(#s1Top)" stroke="#FFFFFF" strokeWidth="1.5" />
        <polygon points="30,52 90,78 90,94 30,68" fill="#D5E2DA" />
        <polygon points="90,78 150,52 150,68 90,94" fill="#BFD0C6" />
        {/* Floating Input Bars */}
        <g className="animate-float-slow">
          <rect x="64" y="34" width="52" height="10" rx="5" fill="#FFFFFF" stroke="#D5E2DA" />
          <rect x="68" y="37" width="24" height="4" rx="2" fill="url(#s1Accent)" />
          <rect x="58" y="50" width="64" height="10" rx="5" fill="#FFFFFF" stroke="#D5E2DA" />
          <rect x="62" y="53" width="38" height="4" rx="2" fill="#5386AD" />
        </g>
        <circle cx="136" cy="30" r="6" fill="#CFE1D6" className="animate-float-delayed" />
      </svg>
    );
  }

  if (step === 2) {
    return (
      <svg
        viewBox="0 0 180 130"
        className="w-40 h-28 mx-auto drop-shadow-[0_14px_22px_rgba(38,64,56,0.10)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="s2Prism" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6BA3A5" />
            <stop offset="100%" stopColor="#49745C" />
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="114" rx="56" ry="10" fill="#2A443C" fillOpacity="0.1" />
        {/* Concentric Scan Rings */}
        <ellipse
          cx="90"
          cy="78"
          rx="48"
          ry="20"
          fill="#E7F3F3"
          stroke="#94C7C8"
          strokeWidth="1.5"
          className="animate-pulse-ring"
        />
        <ellipse
          cx="90"
          cy="78"
          rx="32"
          ry="13"
          fill="#FFFFFF"
          stroke="#5C8F73"
          strokeWidth="1.5"
        />
        {/* Floating 3D Analyzer Cube */}
        <g className="animate-float-slow">
          <polygon points="90,22 118,35 90,48 62,35" fill="#FFFFFF" stroke="#DCE6E0" />
          <polygon points="62,35 90,48 90,76 62,63" fill="url(#s2Prism)" />
          <polygon points="90,48 118,35 118,63 90,76" fill="#357275" />
          <circle cx="90" cy="35" r="5" fill="#5C8F73" />
        </g>
        <circle cx="44" cy="40" r="4.5" fill="#76A4C6" opacity="0.65" className="animate-float-delayed" />
        <circle cx="136" cy="44" r="5" fill="#7FAE93" opacity="0.7" className="animate-float-gentle" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 130"
      className="w-40 h-28 mx-auto drop-shadow-[0_14px_22px_rgba(38,64,56,0.10)]"
      aria-hidden="true"
    >
      <ellipse cx="90" cy="114" rx="58" ry="10" fill="#2A443C" fillOpacity="0.1" />
      {/* Isometric Result Card Base */}
      <polygon points="90,32 148,56 90,80 32,56" fill="#FFFFFF" stroke="#E2EAE5" strokeWidth="1.5" />
      <polygon points="32,56 90,80 90,94 32,70" fill="#DBE6DF" />
      <polygon points="90,80 148,56 148,70 90,94" fill="#C6D6CD" />
      {/* Floating Status Badges */}
      <g className="animate-float-slow">
        <rect x="48" y="24" width="84" height="32" rx="12" fill="#FFFFFF" stroke="#DFE8E2" strokeWidth="1.5" />
        <circle cx="66" cy="40" r="8" fill="#E6F6EE" />
        <path
          d="M62.5 40l2.3 2.3 4.7-4.8"
          fill="none"
          stroke="#1E9E63"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="81" y="34" width="38" height="4.5" rx="2.2" fill="#49745C" />
        <rect x="81" y="42" width="26" height="3.5" rx="1.7" fill="#C4D4CB" />
      </g>
      <circle cx="138" cy="24" r="5" fill="#F6C46D" opacity="0.85" className="animate-float-delayed" />
    </svg>
  );
}
