import React, { useState } from 'react';
import {
  Sparkles,
  AlertCircle,
  Eraser,
  ArrowRight,
  Layers,
  Thermometer,
  Flame,
  RotateCw,
  Gauge,
  Clock,
} from 'lucide-react';
import { formatTempC } from '../../utils/formatters';

const EMPTY_FORM = {
  machine_type: '',
  air_temperature: '',
  process_temperature: '',
  rotational_speed: '',
  torque: '',
  tool_wear: '',
};

const SAMPLES = {
  normal: {
    machine_type: 'M',
    air_temperature: '300.0',
    process_temperature: '310.0',
    rotational_speed: '1500',
    torque: '40.0',
    tool_wear: '120',
  },
  risk: {
    machine_type: 'L',
    air_temperature: '303.0',
    process_temperature: '313.0',
    rotational_speed: '1400',
    torque: '55.0',
    tool_wear: '240',
  },
};

function buildInitialState(initialValues) {
  if (!initialValues) return { ...EMPTY_FORM };
  return {
    machine_type: initialValues.machine_type ? String(initialValues.machine_type) : '',
    air_temperature:
      initialValues.air_temperature !== undefined && initialValues.air_temperature !== null
        ? String(initialValues.air_temperature)
        : '',
    process_temperature:
      initialValues.process_temperature !== undefined && initialValues.process_temperature !== null
        ? String(initialValues.process_temperature)
        : '',
    rotational_speed:
      initialValues.rotational_speed !== undefined && initialValues.rotational_speed !== null
        ? String(initialValues.rotational_speed)
        : '',
    torque:
      initialValues.torque !== undefined && initialValues.torque !== null
        ? String(initialValues.torque)
        : '',
    tool_wear:
      initialValues.tool_wear !== undefined && initialValues.tool_wear !== null
        ? String(initialValues.tool_wear)
        : '',
  };
}

export function MachineCheckForm({ onSubmit, loading, initialValues }) {
  const [formData, setFormData] = useState(() => buildInitialState(initialValues));
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const applySample = (key) => {
    setFormData({ ...SAMPLES[key] });
    setErrors({});
  };

  const clearAll = () => {
    setFormData({ ...EMPTY_FORM });
    setErrors({});
  };

  const validate = () => {
    const nextErrors = {};

    if (!['L', 'M', 'H'].includes(formData.machine_type)) {
      nextErrors.machine_type = 'Please select a machine type.';
    }

    const air = parseFloat(formData.air_temperature);
    if (formData.air_temperature === '' || Number.isNaN(air) || air < 250 || air > 350) {
      nextErrors.air_temperature = 'Enter a value between 250 and 350 K.';
    }

    const proc = parseFloat(formData.process_temperature);
    if (formData.process_temperature === '' || Number.isNaN(proc) || proc < 250 || proc > 400) {
      nextErrors.process_temperature = 'Enter a value between 250 and 400 K.';
    } else if (!Number.isNaN(air) && proc < air) {
      nextErrors.process_temperature = 'Process temperature should be at least the air temperature.';
    }

    const speed = parseInt(formData.rotational_speed, 10);
    if (
      formData.rotational_speed === '' ||
      Number.isNaN(speed) ||
      speed <= 0 ||
      speed > 10000
    ) {
      nextErrors.rotational_speed = 'Enter a value between 1 and 10,000 RPM.';
    }

    const torque = parseFloat(formData.torque);
    if (formData.torque === '' || Number.isNaN(torque) || torque < 0 || torque > 200) {
      nextErrors.torque = 'Enter a value between 0 and 200 Nm.';
    }

    const wear = parseInt(formData.tool_wear, 10);
    if (formData.tool_wear === '' || Number.isNaN(wear) || wear < 0 || wear > 300) {
      nextErrors.tool_wear = 'Enter a value between 0 and 300 minutes.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      machine_type: formData.machine_type,
      air_temperature: parseFloat(formData.air_temperature),
      process_temperature: parseFloat(formData.process_temperature),
      rotational_speed: parseInt(formData.rotational_speed, 10),
      torque: parseFloat(formData.torque),
      tool_wear: parseInt(formData.tool_wear, 10),
    });
  };

  const airC = formatTempC(formData.air_temperature);
  const procC = formatTempC(formData.process_temperature);

  const inputBaseClass =
    'w-full px-4 py-3 text-sm rounded-2xl bg-[#FAFBF9] border text-[#1E292B] placeholder:text-[#98A7A9] focus:outline-none focus:bg-white focus:ring-4 transition-all';

  return (
    <div className="bg-white/90 backdrop-blur-xs rounded-[2rem] border border-[#E6ECE7] shadow-soft p-6 sm:p-8 lg:p-10">
      {/* Quick Sample & Reset Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EDF1EE]">
        <div>
          <h2 className="font-display text-base sm:text-lg font-bold text-[#1E292B]">
            Machine Details
          </h2>
          <p className="text-xs sm:text-sm text-[#66787A] mt-0.5">
            Fill in your readings below or try a sample profile to preview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => applySample('normal')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200/80 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-sage-600" />
            <span>Normal Sample</span>
          </button>
          <button
            type="button"
            onClick={() => applySample('risk')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 transition-colors cursor-pointer"
          >
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>Risk Sample</span>
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#F4F6F4] hover:bg-[#E9ECEA] text-[#4E6062] border border-[#E1E7E3] transition-colors cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-7">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Machine Type */}
          <div className="space-y-1.5">
            <label
              htmlFor="machine_type"
              className="flex items-center justify-between text-sm font-semibold text-[#253335]"
            >
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-sage-600" />
                <span>Machine Type</span>
              </span>
              <span className="text-xs font-medium text-[#7A8B8D]">Category</span>
            </label>
            <select
              id="machine_type"
              value={formData.machine_type}
              onChange={(e) => handleChange('machine_type', e.target.value)}
              className={`${inputBaseClass} ${
                errors.machine_type
                  ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
                  : 'border-[#DFE6E1] focus:border-sage-500 focus:ring-sage-100'
              }`}
            >
              <option value="">Select machine type</option>
              <option value="L">Light Duty (L)</option>
              <option value="M">Standard Duty (M)</option>
              <option value="H">Heavy Duty (H)</option>
            </select>
            <p className="text-xs text-[#708284]">
              Choose the duty tier that matches your equipment.
            </p>
            {errors.machine_type && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {errors.machine_type}
              </p>
            )}
          </div>

          {/* 2. Air Temperature (K) */}
          <div className="space-y-1.5">
            <label
              htmlFor="air_temperature"
              className="flex items-center justify-between text-sm font-semibold text-[#253335]"
            >
              <span className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-mistblue-500" />
                <span>Air Temperature (K)</span>
              </span>
              <span className="text-xs font-medium text-[#7A8B8D]">250 – 350 K</span>
            </label>
            <div className="relative">
              <input
                id="air_temperature"
                type="number"
                step="0.1"
                min="250"
                max="350"
                value={formData.air_temperature}
                onChange={(e) => handleChange('air_temperature', e.target.value)}
                placeholder="e.g. 300.0"
                className={`${inputBaseClass} pr-12 ${
                  errors.air_temperature
                    ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
                    : 'border-[#DFE6E1] focus:border-sage-500 focus:ring-sage-100'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7A8B8D] pointer-events-none">
                K
              </span>
            </div>
            <p className="text-xs text-[#708284]">
              Room or surrounding air temperature{airC ? ` (${airC})` : ''}.
            </p>
            {errors.air_temperature && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {errors.air_temperature}
              </p>
            )}
          </div>

          {/* 3. Process Temperature (K) */}
          <div className="space-y-1.5">
            <label
              htmlFor="process_temperature"
              className="flex items-center justify-between text-sm font-semibold text-[#253335]"
            >
              <span className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Process Temperature (K)</span>
              </span>
              <span className="text-xs font-medium text-[#7A8B8D]">250 – 400 K</span>
            </label>
            <div className="relative">
              <input
                id="process_temperature"
                type="number"
                step="0.1"
                min="250"
                max="400"
                value={formData.process_temperature}
                onChange={(e) => handleChange('process_temperature', e.target.value)}
                placeholder="e.g. 310.0"
                className={`${inputBaseClass} pr-12 ${
                  errors.process_temperature
                    ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
                    : 'border-[#DFE6E1] focus:border-sage-500 focus:ring-sage-100'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7A8B8D] pointer-events-none">
                K
              </span>
            </div>
            <p className="text-xs text-[#708284]">
              Operating heat during work{procC ? ` (${procC})` : ''}. Must be at least air temperature.
            </p>
            {errors.process_temperature && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {errors.process_temperature}
              </p>
            )}
          </div>

          {/* 4. Rotational Speed (RPM) */}
          <div className="space-y-1.5">
            <label
              htmlFor="rotational_speed"
              className="flex items-center justify-between text-sm font-semibold text-[#253335]"
            >
              <span className="flex items-center gap-2">
                <RotateCw className="w-4 h-4 text-tealcalm-500" />
                <span>Rotational Speed (RPM)</span>
              </span>
              <span className="text-xs font-medium text-[#7A8B8D]">1 – 10,000 RPM</span>
            </label>
            <div className="relative">
              <input
                id="rotational_speed"
                type="number"
                step="1"
                min="1"
                max="10000"
                value={formData.rotational_speed}
                onChange={(e) => handleChange('rotational_speed', e.target.value)}
                placeholder="e.g. 1500"
                className={`${inputBaseClass} pr-14 ${
                  errors.rotational_speed
                    ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
                    : 'border-[#DFE6E1] focus:border-sage-500 focus:ring-sage-100'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7A8B8D] pointer-events-none">
                RPM
              </span>
            </div>
            <p className="text-xs text-[#708284]">
              How fast the main shaft is currently spinning.
            </p>
            {errors.rotational_speed && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {errors.rotational_speed}
              </p>
            )}
          </div>

          {/* 5. Torque (Nm) */}
          <div className="space-y-1.5">
            <label
              htmlFor="torque"
              className="flex items-center justify-between text-sm font-semibold text-[#253335]"
            >
              <span className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-sage-600" />
                <span>Torque (Nm)</span>
              </span>
              <span className="text-xs font-medium text-[#7A8B8D]">0 – 200 Nm</span>
            </label>
            <div className="relative">
              <input
                id="torque"
                type="number"
                step="0.1"
                min="0"
                max="200"
                value={formData.torque}
                onChange={(e) => handleChange('torque', e.target.value)}
                placeholder="e.g. 40.0"
                className={`${inputBaseClass} pr-12 ${
                  errors.torque
                    ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
                    : 'border-[#DFE6E1] focus:border-sage-500 focus:ring-sage-100'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7A8B8D] pointer-events-none">
                Nm
              </span>
            </div>
            <p className="text-xs text-[#708284]">
              Turning force applied during machine operation.
            </p>
            {errors.torque && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {errors.torque}
              </p>
            )}
          </div>

          {/* 6. Tool Wear (Minutes) */}
          <div className="space-y-1.5">
            <label
              htmlFor="tool_wear"
              className="flex items-center justify-between text-sm font-semibold text-[#253335]"
            >
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-mistblue-500" />
                <span>Tool Wear (Minutes)</span>
              </span>
              <span className="text-xs font-medium text-[#7A8B8D]">0 – 300 Min</span>
            </label>
            <div className="relative">
              <input
                id="tool_wear"
                type="number"
                step="1"
                min="0"
                max="300"
                value={formData.tool_wear}
                onChange={(e) => handleChange('tool_wear', e.target.value)}
                placeholder="e.g. 120"
                className={`${inputBaseClass} pr-14 ${
                  errors.tool_wear
                    ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
                    : 'border-[#DFE6E1] focus:border-sage-500 focus:ring-sage-100'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7A8B8D] pointer-events-none">
                min
              </span>
            </div>
            <p className="text-xs text-[#708284]">
              Total active cutting or operating wear time on the tool.
            </p>
            {errors.tool_wear && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {errors.tool_wear}
              </p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-[#EDF1EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#6E8082]">
            All six readings are checked in real time against our predictive health model.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-sage-600 to-tealcalm-600 hover:from-sage-700 hover:to-tealcalm-700 disabled:opacity-65 text-white font-semibold text-sm shadow-float hover:shadow-soft-lg transition-all duration-200 cursor-pointer"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                <span>Checking Machine...</span>
              </>
            ) : (
              <>
                <span>Check Machine Health</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
