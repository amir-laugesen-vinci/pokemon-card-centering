import { describe, expect, it } from 'vitest';
import { createDefaultGuides } from './default-guides';

describe('default guides', () => {
  it('creates 8 guides for a loaded image', () => {
    const guides = createDefaultGuides(1000, 1400);

    expect(Object.values(guides)).toHaveLength(8);
    expect(guides.leftOuter.axis).toBe('x');
    expect(guides.topOuter.axis).toBe('y');
  });
});
