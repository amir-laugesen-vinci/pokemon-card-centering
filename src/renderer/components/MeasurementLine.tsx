import { Line } from 'react-konva';
import type { KonvaEventObject } from 'konva/lib/Node';
import type { GuideLine } from '../types/card';

type MeasurementLineProps = {
  guide: GuideLine;
  imageWidth: number;
  imageHeight: number;
  onChange: (position: number) => void;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function MeasurementLine({ guide, imageWidth, imageHeight, onChange }: MeasurementLineProps) {
  const isVertical = guide.axis === 'x';
  const stroke = guide.role === 'outer' ? '#f7f3e8' : '#29d3c2';
  const dash = guide.role === 'outer' ? [10, 8] : undefined;

  function handleDragMove(event: KonvaEventObject<DragEvent>): void {
    const node = event.target;

    if (isVertical) {
      const nextX = clamp(node.x(), 0, imageWidth);
      node.x(nextX);
      node.y(0);
      onChange(nextX);
      return;
    }

    const nextY = clamp(node.y(), 0, imageHeight);
    node.x(0);
    node.y(nextY);
    onChange(nextY);
  }

  return (
    <Line
      points={isVertical ? [0, 0, 0, imageHeight] : [0, 0, imageWidth, 0]}
      x={isVertical ? guide.position : 0}
      y={isVertical ? 0 : guide.position}
      draggable
      stroke={stroke}
      strokeWidth={2}
      dash={dash}
      hitStrokeWidth={18}
      shadowColor="#000000"
      shadowBlur={6}
      shadowOpacity={0.6}
      onDragStart={(event) => {
        event.cancelBubble = true;
      }}
      onDragMove={handleDragMove}
      onDragEnd={handleDragMove}
    />
  );
}
