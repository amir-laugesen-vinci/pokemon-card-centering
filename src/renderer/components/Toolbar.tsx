import { Maximize2, RotateCcw, Upload } from 'lucide-react';
import type { CardSide } from '../types/card';
import { useMeasurementStore } from '../store/measurementStore';
import { loadImageMetadata } from '../utils/image';

type ToolbarProps = {
  side: CardSide;
};

export function Toolbar({ side }: ToolbarProps) {
  const setImage = useMeasurementStore((state) => state.setImage);
  const resetGuides = useMeasurementStore((state) => state.resetGuides);
  const requestFit = useMeasurementStore((state) => state.requestFit);
  const sideState = useMeasurementStore((state) => state.sides[side]);
  const label = side === 'front' ? 'Front' : 'Back';

  async function handleImport(): Promise<void> {
    const selected = await window.electronAPI.selectImage();

    if (!selected) {
      return;
    }

    const metadata = await loadImageMetadata(selected.url);

    setImage(side, {
      ...selected,
      ...metadata
    });
  }

  return (
    <div className="toolbar">
      <div>
        <p className="panel-kicker">{label}</p>
        <h2>{sideState.image?.name ?? `${label} scan`}</h2>
      </div>
      <div className="toolbar-actions">
        <button type="button" className="icon-button primary" onClick={handleImport} title={`Import ${label}`}>
          <Upload aria-hidden="true" size={18} />
        </button>
        <button type="button" className="icon-button" onClick={() => requestFit(side)} title="Fit image" disabled={!sideState.image}>
          <Maximize2 aria-hidden="true" size={18} />
        </button>
        <button type="button" className="icon-button" onClick={() => resetGuides(side)} title="Reset guides" disabled={!sideState.image}>
          <RotateCcw aria-hidden="true" size={18} />
        </button>
      </div>
    </div>
  );
}
