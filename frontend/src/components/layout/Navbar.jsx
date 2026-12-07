import React, { useState } from 'react';
import { Home, LayoutGrid, Activity, Menu, X } from 'lucide-react';

export function Navbar({
  activePage,
  onNavigate,
  backendStatus,
  onRefreshBackend,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'check', label: 'Check Machine Health', icon: Activity },
  ];

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 lg:px-8 pt-4 pb-2 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className="bg-white/80 backdrop-blur-md border border-[#E5EAE6] rounded-2xl shadow-soft px-4 sm:px-5 py-3 flex items-center justify-between gap-4 transition-all"
        >
          {/* Brand Logo + App Name */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 rounded-xl pr-2 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sage-500 to-tealcalm-600 flex items-center justify-center shadow-sm group-hover:scale-[1.03] transition-transform duration-200 shrink-0">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-5 h-5 text-white"
                aria-hidden="true"
              >
                <path
                  d="M4 17.5h5.2l2.8-6.5 4.2 11.5 3.3-7.2H28"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="25.5" cy="8.5" r="2.2" fill="#BCEAD3" />
              </svg>
            </div>
            <div className="min-w-0">
              <span className="font-display font-bold text-sm sm:text-base text-[#1E292B] tracking-tight block truncate">
                Machine Health Monitor
              </span>
              <span className="text-[11px] text-[#667779] hidden sm:block leading-none mt-0.5">
                Predictive Equipment Care
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 bg-[#F3F6F4] p-1 rounded-xl border border-[#E7ECE8]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 px-3.5 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-sage-800 shadow-xs border border-[#E2E9E4]'
                      : 'text-[#5A6C6E] hover:text-[#1E292B] hover:bg-white/60 border border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-sage-600' : 'text-[#7B8B8D]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Status Indicator + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onRefreshBackend}
              title="Check service connection"
              className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[#F5F8F6] hover:bg-[#ECF2EE] border border-[#E2E9E4] text-[#4C5F61] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="relative flex h-2 w-2">
                {backendStatus?.isOnline && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    backendStatus?.checking
                      ? 'bg-amber-400'
                      : backendStatus?.isOnline
                      ? 'bg-emerald-500'
                      : 'bg-rose-500'
                  }`}
                />
              </span>
              <span>
                {backendStatus?.checking
                  ? 'Connecting'
                  : backendStatus?.isOnline
                  ? 'Service Ready'
                  : 'Service Offline'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4F7F5] hover:bg-[#E9EFEA] border border-[#E2E9E4] text-[#324345] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 bg-white/95 backdrop-blur-md border border-[#E5EAE6] rounded-2xl shadow-soft-lg p-3 space-y-1.5 animate-fade-slide-up">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-sage-50 text-sage-800 border border-sage-200'
                      : 'text-[#4B5D5F] hover:bg-[#F5F8F6]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-sage-600' : 'text-[#7B8B8D]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="pt-2 mt-1 border-t border-[#EDF1EE] flex items-center justify-between px-3 py-1.5 text-xs text-[#5E7072]">
              <span>Prediction Service</span>
              <button
                type="button"
                onClick={onRefreshBackend}
                className="inline-flex items-center gap-1.5 font-medium text-[#2F4547] cursor-pointer"
              >
                <span
                  className={`inline-block w-2 h-2 rounded-full ${
                    backendStatus?.checking
                      ? 'bg-amber-400'
                      : backendStatus?.isOnline
                      ? 'bg-emerald-500'
                      : 'bg-rose-500'
                  }`}
                />
                <span>
                  {backendStatus?.checking
                    ? 'Connecting...'
                    : backendStatus?.isOnline
                    ? 'Online'
                    : 'Offline (Tap to retry)'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
