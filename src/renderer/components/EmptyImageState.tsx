import { ImagePlus } from 'lucide-react';
import type { CardSide } from '../types/card';

type EmptyImageStateProps = {
  side: CardSide;
};

export function EmptyImageState({ side }: EmptyImageStateProps) {
  return (
    <div className="empty-state">
      <ImagePlus aria-hidden="true" size={34} />
      <p>{side === 'front' ? 'Front scan' : 'Back scan'}</p>
    </div>
  );
}
