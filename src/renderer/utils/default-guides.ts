import type { GuideMap } from '../types/card';

function line(position: number, id: keyof GuideMap, axis: 'x' | 'y', edge: 'left' | 'right' | 'top' | 'bottom', role: 'outer' | 'inner') {
  return {
    id,
    axis,
    edge,
    role,
    position
  };
}

export function createDefaultGuides(width: number, height: number): GuideMap {
  const leftOuter = width * 0.06;
  const leftInner = width * 0.16;
  const rightInner = width * 0.84;
  const rightOuter = width * 0.94;
  const topOuter = height * 0.06;
  const topInner = height * 0.16;
  const bottomInner = height * 0.84;
  const bottomOuter = height * 0.94;

  return {
    leftOuter: line(leftOuter, 'leftOuter', 'x', 'left', 'outer'),
    leftInner: line(leftInner, 'leftInner', 'x', 'left', 'inner'),
    rightInner: line(rightInner, 'rightInner', 'x', 'right', 'inner'),
    rightOuter: line(rightOuter, 'rightOuter', 'x', 'right', 'outer'),
    topOuter: line(topOuter, 'topOuter', 'y', 'top', 'outer'),
    topInner: line(topInner, 'topInner', 'y', 'top', 'inner'),
    bottomInner: line(bottomInner, 'bottomInner', 'y', 'bottom', 'inner'),
    bottomOuter: line(bottomOuter, 'bottomOuter', 'y', 'bottom', 'outer')
  };
}
