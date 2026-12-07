import React, { useState, useRef } from 'react';
import { ServerCrash, ArrowLeft } from 'lucide-react';
import { MachineCheckForm } from '../components/forms/MachineCheckForm';
import { HealthResultPanel } from '../components/common/HealthResultPanel';
import { predictFailure } from '../services/api';

export function CheckHealthPage({
  onPredictionComplete,
  prefillValues,
  prefillVersion,
  onClearPrefill,
  onBack,
  backLabel = 'Back to Dashboard',
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastResult, setLastResult] = useState(null);
  const [lastInput, setLastInput] = useState(null);
  const [resetCount, setResetCount] = useState(0);
  const resultRef = useRef(null);

  const handlePredict = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await predictFailure(formData);
      setLastInput(formData);
      setLastResult(response);

      if (onPredictionComplete) {
        onPredictionComplete({
          input: formData,
          result: response,
        });
      }

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    } catch (err) {
      setError({
        message: err.message || 'Unable to check machine health right now.',
        status: err.status,
        isNetworkError: err.isNetworkError,
      });
      setLastResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckAnother = () => {
    setLastResult(null);
    setLastInput(null);
    setError(null);
    if (onClearPrefill) {
      onClearPrefill();
    }
    setResetCount((c) => c + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-slide-up">
      {/* Page Heading */}
      <div className="space-y-3 text-center sm:text-left">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 hover:text-sage-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </button>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1B2628] tracking-tight">
          Let's Check Your Machine
        </h1>
        <p className="text-base text-[#5B6D6F] max-w-2xl">
          Enter a few details about your machine to understand its current condition.
        </p>
      </div>

      {/* Input Form */}
      <MachineCheckForm
        key={`${prefillVersion}-${resetCount}`}
        onSubmit={handlePredict}
        loading={loading}
        initialValues={prefillValues}
      />

      {/* Friendly Error Message */}
      {error && (
        <div
          role="alert"
          className="bg-rose-50/90 border border-rose-200 rounded-2xl p-5 text-rose-900 shadow-soft flex items-start gap-3.5 animate-fade-slide-up"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-700 shrink-0">
            <ServerCrash className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-sm">
            <h3 className="font-bold text-rose-950">
              Could Not Complete Health Check {error.status ? `(HTTP ${error.status})` : ''}
            </h3>
            <p className="text-rose-800 leading-relaxed">{error.message}</p>
            {error.isNetworkError && (
              <p className="text-xs text-rose-700 pt-1">
                Please make sure the prediction backend service is running and reachable, then try again.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Prediction Results */}
      <div ref={resultRef}>
        <HealthResultPanel
          result={lastResult}
          input={lastInput}
          onCheckAnother={handleCheckAnother}
        />
      </div>
    </div>
  );
}
