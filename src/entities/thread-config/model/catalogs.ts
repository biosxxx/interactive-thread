import type { ThreadFamily, ThreadMeta, ThreadSize, ThreadStandard } from './types';

export const THREAD_SIZES: ThreadSize[] = [
  '1/8',
  '1/4',
  '3/8',
  '1/2',
  '3/4',
  '1',
  '1-1/4',
  '1-1/2',
  '2',
];

export const MALE_STANDARDS: ThreadStandard[] = ['G', 'R', 'NPT', 'NPTF'];
export const FEMALE_STANDARDS: ThreadStandard[] = ['G', 'Rp', 'Rc', 'NPT', 'NPTF'];
export const MATRIX_STANDARDS: ThreadStandard[] = ['G', 'Rp', 'R', 'Rc', 'NPT', 'NPTF'];

export const FAMILY_STANDARD_MAP: Record<ThreadFamily, ThreadStandard[]> = {
  BSP: ['G', 'Rp', 'R', 'Rc'],
  NPT: ['NPT', 'NPTF'],
};

export const THREAD_META: Record<ThreadStandard, ThreadMeta> = {
  G: {
    standard: 'G',
    family: 'BSP',
    form: 'parallel',
    angle: 55,
    sealingMode: 'face',
    titleKey: 'standards.g.title',
    descriptionKey: 'standards.g.description',
  },
  Rp: {
    standard: 'Rp',
    family: 'BSP',
    form: 'parallel',
    angle: 55,
    sealingMode: 'thread',
    titleKey: 'standards.rp.title',
    descriptionKey: 'standards.rp.description',
  },
  R: {
    standard: 'R',
    family: 'BSP',
    form: 'tapered',
    angle: 55,
    sealingMode: 'thread',
    titleKey: 'standards.r.title',
    descriptionKey: 'standards.r.description',
  },
  Rc: {
    standard: 'Rc',
    family: 'BSP',
    form: 'tapered',
    angle: 55,
    sealingMode: 'thread',
    titleKey: 'standards.rc.title',
    descriptionKey: 'standards.rc.description',
  },
  NPT: {
    standard: 'NPT',
    family: 'NPT',
    form: 'tapered',
    angle: 60,
    sealingMode: 'thread',
    titleKey: 'standards.npt.title',
    descriptionKey: 'standards.npt.description',
  },
  NPTF: {
    standard: 'NPTF',
    family: 'NPT',
    form: 'tapered',
    angle: 60,
    sealingMode: 'dryseal',
    titleKey: 'standards.nptf.title',
    descriptionKey: 'standards.nptf.description',
  },
};

export const SIZE_SCALE_MAP: Record<ThreadSize, number> = {
  '1/8': 0.62,
  '1/4': 0.72,
  '3/8': 0.79,
  '1/2': 0.86,
  '3/4': 0.98,
  '1': 1.1,
  '1-1/4': 1.2,
  '1-1/2': 1.3,
  '2': 1.42,
};

export const familyOf = (standard: ThreadStandard): ThreadFamily => THREAD_META[standard].family;
