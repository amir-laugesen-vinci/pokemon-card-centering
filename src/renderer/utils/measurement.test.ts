import { describe, expect, it } from 'vitest';
import { createDefaultGuides } from './default-guides';
import { getBorderMeasurements } from './measurement';

describe('border measurements', () => {
  it('measures the distance between outer and inner guides', () => {
    const guides = createDefaultGuides(1000, 1400);

    guides.leftOuter.position = 10;
    guides.leftInner.position = 110;
    guides.rightInner.position = 850;
    guides.rightOuter.position = 970;
    guides.topOuter.position = 20;
    guides.topInner.position = 180;
    guides.bottomInner.position = 1200;
    guides.bottomOuter.position = 1360;

    expect(getBorderMeasurements(guides)).toEqual({
      left: 100,
      right: 120,
      top: 160,
      bottom: 160
    });
  });
});
