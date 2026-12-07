/**
 * Utility formatters for sensor readings and machine health results.
 */

export function formatPercentage(ratio) {
  if (ratio === null || ratio === undefined || Number.isNaN(Number(ratio))) {
    return '--';
  }
  return `${(Number(ratio) * 100).toFixed(1)}%`;
}

export function formatTempC(tempK) {
  if (tempK === null || tempK === undefined || tempK === '' || Number.isNaN(Number(tempK))) {
    return null;
  }
  return `${(Number(tempK) - 273.15).toFixed(1)} °C`;
}

export function formatCheckDate(isoOrDate) {
  if (!isoOrDate) return '--';
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return String(isoOrDate);
  return d.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }) +
    ' · ' +
    d.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
}

export function getMachineTypeLabel(type) {
  switch (type) {
    case 'L':
      return 'Light Duty (Type L)';
    case 'M':
      return 'Standard Duty (Type M)';
    case 'H':
      return 'Heavy Duty (Type H)';
    default:
      return type ? `Type ${type}` : 'Unknown';
  }
}

export function getHealthTier(isRisk, probability) {
  if (!isRisk) return 'good';
  if (typeof probability === 'number' && probability >= 0.7) return 'high';
  return 'attention';
}

export function getMachineTypeShort(type) {
  switch (type) {
    case 'L':
      return 'Light Duty (L)';
    case 'M':
      return 'Standard Duty (M)';
    case 'H':
      return 'Heavy Duty (H)';
    default:
      return type ? `Type ${type}` : '--';
  }
}
