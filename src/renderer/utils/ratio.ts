import type { BorderMeasurements, CardSide, RatioResult, RatioStatus, SideRatioResult } from '../types/card';

const THRESHOLDS: Record<CardSide, number> = {
  front: 60,
  back: 75
};

function roundPercent(value: number): number {
  return Math.round(value * 10) / 10;
}

export function evaluatePair(firstValue: number, secondValue: number, threshold: number): RatioResult {
  const total = firstValue + secondValue;

  if (total <= 0) {
    return {
      first: 0,
      second: 0,
      max: 0,
      threshold,
      status: 'out'
    };
  }

  const first = roundPercent((firstValue / total) * 100);
  const second = roundPercent((secondValue / total) * 100);
  const max = Math.max(first, second);

  return {
    first,
    second,
    max,
    threshold,
    status: max <= threshold ? 'ok' : 'out'
  };
}

export function evaluateSideRatios(side: CardSide, measurements: BorderMeasurements): SideRatioResult {
  const threshold = THRESHOLDS[side];
  const horizontal = evaluatePair(measurements.left, measurements.right, threshold);
  const vertical = evaluatePair(measurements.top, measurements.bottom, threshold);
  const status: RatioStatus = horizontal.status === 'ok' && vertical.status === 'ok' ? 'ok' : 'out';

  return {
    horizontal,
    vertical,
    status
  };
}

export function formatRatio(result: RatioResult): string {
  return `${result.first}/${result.second}`;
}
