export type CardSide = 'front' | 'back';

export type Axis = 'x' | 'y';

export type GuideRole = 'outer' | 'inner';

export type GuideEdge = 'left' | 'right' | 'top' | 'bottom';

export type GuideId =
  | 'leftOuter'
  | 'leftInner'
  | 'rightInner'
  | 'rightOuter'
  | 'topOuter'
  | 'topInner'
  | 'bottomInner'
  | 'bottomOuter';

export type GuideLine = {
  id: GuideId;
  axis: Axis;
  edge: GuideEdge;
  role: GuideRole;
  position: number;
};

export type GuideMap = Record<GuideId, GuideLine>;

export type ImageAsset = {
  name: string;
  path: string;
  url: string;
  width: number;
  height: number;
};

export type ViewTransform = {
  x: number;
  y: number;
  scale: number;
};

export type BorderMeasurements = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

export type RatioStatus = 'ok' | 'out';

export type RatioResult = {
  first: number;
  second: number;
  max: number;
  threshold: number;
  status: RatioStatus;
};

export type SideRatioResult = {
  horizontal: RatioResult;
  vertical: RatioResult;
  status: RatioStatus;
};
