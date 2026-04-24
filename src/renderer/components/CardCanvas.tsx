import { useEffect, useMemo, useRef, useState } from 'react';
import { Group, Image as KonvaImage, Layer, Rect, Stage } from 'react-konva';
import type { KonvaEventObject } from 'konva/lib/Node';
import type { CardSide, GuideId, ViewTransform } from '../types/card';
import { useMeasurementStore } from '../store/measurementStore';
import { getFitView, useImageElement } from '../utils/image';
import { MeasurementLine } from './MeasurementLine';
import { EmptyImageState } from './EmptyImageState';

type CardCanvasProps = {
  side: CardSide;
};

type CanvasSize = {
  width: number;
  height: number;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function CardCanvas({ side }: CardCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<CanvasSize>({ width: 800, height: 620 });
  const sideState = useMeasurementStore((state) => state.sides[side]);
  const updateGuide = useMeasurementStore((state) => state.updateGuide);
  const setView = useMeasurementStore((state) => state.setView);
  const imageElement = useImageElement(sideState.image?.url);

  const guideList = useMemo(() => Object.values(sideState.guides), [sideState.guides]);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      setSize({
        width: Math.max(entry.contentRect.width, 1),
        height: Math.max(entry.contentRect.height, 1)
      });
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sideState.image || size.width <= 1 || size.height <= 1) {
      return;
    }

    setView(side, getFitView(sideState.image.width, sideState.image.height, size.width, size.height));
  }, [side, sideState.image?.url, sideState.fitRequest, size.width, size.height, setView]);

  function handleWheel(event: KonvaEventObject<WheelEvent>): void {
    if (!sideState.image) {
      return;
    }

    event.evt.preventDefault();
    const stage = event.target.getStage();
    const pointer = stage?.getPointerPosition();

    if (!pointer) {
      return;
    }

    const oldScale = sideState.view.scale;
    const scaleBy = 1.08;
    const nextScale = clamp(event.evt.deltaY > 0 ? oldScale / scaleBy : oldScale * scaleBy, 0.05, 8);
    const mousePointTo = {
      x: (pointer.x - sideState.view.x) / oldScale,
      y: (pointer.y - sideState.view.y) / oldScale
    };

    setView(side, {
      scale: nextScale,
      x: pointer.x - mousePointTo.x * nextScale,
      y: pointer.y - mousePointTo.y * nextScale
    });
  }

  function handleGroupDragEnd(event: KonvaEventObject<DragEvent>): void {
    const nextView: ViewTransform = {
      ...sideState.view,
      x: event.target.x(),
      y: event.target.y()
    };

    setView(side, nextView);
  }

  return (
    <div className="canvas-shell" ref={containerRef}>
      {!sideState.image ? <EmptyImageState side={side} /> : null}
      <Stage width={size.width} height={size.height} onWheel={handleWheel} className="canvas-stage">
        <Layer>
          <Rect width={size.width} height={size.height} fill="#151515" />
          {sideState.image && imageElement ? (
            <Group
              x={sideState.view.x}
              y={sideState.view.y}
              scaleX={sideState.view.scale}
              scaleY={sideState.view.scale}
              draggable
              onDragEnd={handleGroupDragEnd}
            >
              <KonvaImage image={imageElement} width={sideState.image.width} height={sideState.image.height} />
              {guideList.map((guide) => (
                <MeasurementLine
                  key={guide.id}
                  guide={guide}
                  imageWidth={sideState.image?.width ?? 0}
                  imageHeight={sideState.image?.height ?? 0}
                  onChange={(position) => updateGuide(side, guide.id as GuideId, position)}
                />
              ))}
            </Group>
          ) : null}
        </Layer>
      </Stage>
    </div>
  );
}
