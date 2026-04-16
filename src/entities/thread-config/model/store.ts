import { create } from 'zustand';
import { DEFAULT_STATE } from './defaults';
import {
  FAMILY_STANDARD_MAP,
  FEMALE_STANDARDS,
  MALE_STANDARDS,
} from './catalogs';
import type {
  Language,
  PreviewMode,
  ThreadConfiguratorState,
  ThreadFamily,
  ThreadSelection,
  ThreadStandard,
} from './types';

type StoreState = ThreadConfiguratorState & {
  matrixFamilyFilter: ThreadFamily[];
  setLanguage: (language: Language) => void;
  setPreviewMode: (previewMode: PreviewMode) => void;
  setMaleStandard: (standard: ThreadStandard) => void;
  setFemaleStandard: (standard: ThreadStandard) => void;
  setMaleSize: (size: ThreadSelection['size']) => void;
  setFemaleSize: (size: ThreadSelection['size']) => void;
  toggleMatrixFamily: (family: ThreadFamily) => void;
  applyMatrixPair: (maleStandard: ThreadStandard, femaleStandard: ThreadStandard) => void;
};

const keepValidMale = (standard: ThreadStandard) =>
  MALE_STANDARDS.includes(standard) ? standard : 'R';

const keepValidFemale = (standard: ThreadStandard) =>
  FEMALE_STANDARDS.includes(standard) ? standard : 'Rc';

export const useConfiguratorStore = create<StoreState>((set) => ({
  ...DEFAULT_STATE,
  matrixFamilyFilter: Object.keys(FAMILY_STANDARD_MAP) as ThreadFamily[],
  setLanguage: (language) => set({ language }),
  setPreviewMode: (previewMode) => set({ previewMode }),
  setMaleStandard: (standard) =>
    set((state) => ({
      male: { ...state.male, standard: keepValidMale(standard) },
    })),
  setFemaleStandard: (standard) =>
    set((state) => ({
      female: { ...state.female, standard: keepValidFemale(standard) },
    })),
  setMaleSize: (size) =>
    set((state) => ({
      male: { ...state.male, size },
    })),
  setFemaleSize: (size) =>
    set((state) => ({
      female: { ...state.female, size },
    })),
  toggleMatrixFamily: (family) =>
    set((state) => ({
      matrixFamilyFilter: state.matrixFamilyFilter.includes(family)
        ? state.matrixFamilyFilter.filter((item) => item !== family)
        : [...state.matrixFamilyFilter, family],
    })),
  applyMatrixPair: (maleStandard, femaleStandard) =>
    set((state) => ({
      male: { ...state.male, standard: keepValidMale(maleStandard) },
      female: { ...state.female, standard: keepValidFemale(femaleStandard) },
    })),
}));
