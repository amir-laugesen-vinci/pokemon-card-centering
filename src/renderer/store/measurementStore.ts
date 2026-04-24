import { create } from 'zustand';
import type { CardSide, GuideId, GuideMap, ImageAsset, ViewTransform } from '../types/card';
import { createDefaultGuides } from '../utils/default-guides';

type CardSideState = {
  image: ImageAsset | null;
  guides: GuideMap;
  view: ViewTransform;
  fitRequest: number;
};

type MeasurementStore = {
  sides: Record<CardSide, CardSideState>;
  setImage: (side: CardSide, image: ImageAsset) => void;
  updateGuide: (side: CardSide, guideId: GuideId, position: number) => void;
  resetGuides: (side: CardSide) => void;
  setView: (side: CardSide, view: ViewTransform) => void;
  requestFit: (side: CardSide) => void;
};

const defaultView: ViewTransform = {
  x: 0,
  y: 0,
  scale: 1
};

function createSideState(): CardSideState {
  return {
    image: null,
    guides: createDefaultGuides(1000, 1400),
    view: defaultView,
    fitRequest: 0
  };
}

export const useMeasurementStore = create<MeasurementStore>((set, get) => ({
  sides: {
    front: createSideState(),
    back: createSideState()
  },

  setImage: (side, image) => {
    set((state) => ({
      sides: {
        ...state.sides,
        [side]: {
          ...state.sides[side],
          image,
          guides: createDefaultGuides(image.width, image.height),
          view: defaultView,
          fitRequest: state.sides[side].fitRequest + 1
        }
      }
    }));
  },

  updateGuide: (side, guideId, position) => {
    set((state) => ({
      sides: {
        ...state.sides,
        [side]: {
          ...state.sides[side],
          guides: {
            ...state.sides[side].guides,
            [guideId]: {
              ...state.sides[side].guides[guideId],
              position
            }
          }
        }
      }
    }));
  },

  resetGuides: (side) => {
    const image = get().sides[side].image;

    if (!image) {
      return;
    }

    set((state) => ({
      sides: {
        ...state.sides,
        [side]: {
          ...state.sides[side],
          guides: createDefaultGuides(image.width, image.height)
        }
      }
    }));
  },

  setView: (side, view) => {
    set((state) => ({
      sides: {
        ...state.sides,
        [side]: {
          ...state.sides[side],
          view
        }
      }
    }));
  },

  requestFit: (side) => {
    set((state) => ({
      sides: {
        ...state.sides,
        [side]: {
          ...state.sides[side],
          fitRequest: state.sides[side].fitRequest + 1
        }
      }
    }));
  }
}));
