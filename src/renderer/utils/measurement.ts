import type { BorderMeasurements, GuideMap } from '../types/card';

export function getBorderMeasurements(guides: GuideMap): BorderMeasurements {
  return {
    left: Math.abs(guides.leftInner.position - guides.leftOuter.position),
    right: Math.abs(guides.rightOuter.position - guides.rightInner.position),
    top: Math.abs(guides.topInner.position - guides.topOuter.position),
    bottom: Math.abs(guides.bottomOuter.position - guides.bottomInner.position)
  };
}
