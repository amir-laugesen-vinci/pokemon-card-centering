import type { CardSide } from '../types/card';
import { useMeasurementStore } from '../store/measurementStore';
import { getBorderMeasurements } from '../utils/measurement';
import { evaluateSideRatios, formatRatio } from '../utils/ratio';

type ResultPanelProps = {
  side: CardSide;
};

export function ResultPanel({ side }: ResultPanelProps) {
  const sideState = useMeasurementStore((state) => state.sides[side]);

  if (!sideState.image) {
    return (
      <div className="result-panel muted">
        <span>No scan loaded</span>
      </div>
    );
  }

  const measurements = getBorderMeasurements(sideState.guides);
  const ratios = evaluateSideRatios(side, measurements);

  return (
    <div className={`result-panel ${ratios.status}`}>
      <div className="result-summary">
        <span>{ratios.status === 'ok' ? 'OK' : 'Out'}</span>
        <strong>{side === 'front' ? 'Max 60/40' : 'Max 75/25'}</strong>
      </div>
      <div className="result-grid">
        <div className={`result-row ${ratios.horizontal.status}`}>
          <span>Horizontal</span>
          <strong>{formatRatio(ratios.horizontal)}</strong>
        </div>
        <div className={`result-row ${ratios.vertical.status}`}>
          <span>Vertical</span>
          <strong>{formatRatio(ratios.vertical)}</strong>
        </div>
        <div className="result-row neutral">
          <span>L/R px</span>
          <strong>
            {Math.round(measurements.left)} / {Math.round(measurements.right)}
          </strong>
        </div>
        <div className="result-row neutral">
          <span>T/B px</span>
          <strong>
            {Math.round(measurements.top)} / {Math.round(measurements.bottom)}
          </strong>
        </div>
      </div>
    </div>
  );
}
