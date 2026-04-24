import type { CardSide } from '../types/card';
import { CardCanvas } from './CardCanvas';
import { ResultPanel } from './ResultPanel';
import { Toolbar } from './Toolbar';

const SIDES: CardSide[] = ['front', 'back'];

export function CardWorkspace() {
  return (
    <main className="workspace">
      {SIDES.map((side) => (
        <section className="card-panel" key={side}>
          <Toolbar side={side} />
          <CardCanvas side={side} />
          <ResultPanel side={side} />
        </section>
      ))}
    </main>
  );
}
