export type Language = 'en' | 'ru' | 'et';
export type ThreadStandard = 'G' | 'Rp' | 'R' | 'Rc' | 'NPT' | 'NPTF';
export type ThreadGender = 'male' | 'female';
export type ThreadFamily = 'BSP' | 'NPT';
export type ThreadForm = 'parallel' | 'tapered';
export type ThreadSize =
  | '1/8'
  | '1/4'
  | '3/8'
  | '1/2'
  | '3/4'
  | '1'
  | '1-1/4'
  | '1-1/2'
  | '2';

export type PreviewMode = 'section' | 'technical';
export type CompatibilityLevel = 'ok' | 'caution' | 'no';
export type SealingMode = 'thread' | 'face' | 'dryseal' | 'adapter' | 'none';

export type NoteCode =
  | 'size-mismatch'
  | 'invalid-gender'
  | 'rule-r-rc'
  | 'rule-r-rp'
  | 'rule-g-g-1'
  | 'rule-g-g-2'
  | 'rule-g-rp-1'
  | 'rule-g-rp-2'
  | 'rule-r-g-1'
  | 'rule-r-g-2'
  | 'rule-npt-npt'
  | 'rule-nptf-nptf'
  | 'rule-nptf-npt'
  | 'rule-npt-nptf'
  | 'rule-npt-bsp'
  | 'rule-bsp-npt'
  | 'rule-g-rc'
  | 'rule-default';

export type SealSuggestionId =
  | 'seal-thread-hemp'
  | 'seal-thread-ptfe'
  | 'seal-thread-paste'
  | 'seal-thread-lubricant'
  | 'seal-face-gasket'
  | 'seal-face-bonded'
  | 'seal-face-oring'
  | 'seal-use-adapter';

export type AdapterSuggestionId =
  | 'adapter-g-to-r-rp'
  | 'adapter-g-male-to-r-male'
  | 'adapter-npt-bsp'
  | 'adapter-bsp-npt'
  | 'adapter-g-to-r'
  | 'adapter-consider';

export type DiagnosticCode =
  | 'geometry-aligned'
  | 'size-mismatch'
  | 'angle-mismatch'
  | 'taper-parallel'
  | 'thread-seal-required'
  | 'face-seal-required'
  | 'adapter-required'
  | 'dryseal-capable'
  | 'nonstandard-engagement';

export type ThreadSelection = {
  standard: ThreadStandard;
  gender: ThreadGender;
  size: ThreadSize;
};

export type CompatibilityResult = {
  level: CompatibilityLevel;
  notes: NoteCode[];
  seal: SealSuggestionId[];
  adapters: AdapterSuggestionId[];
  standards: string[];
  diagnostics: DiagnosticCode[];
  sealingMode: SealingMode;
  adapterRequired: boolean;
};

export type ThreadConfiguratorState = {
  language: Language;
  male: ThreadSelection;
  female: ThreadSelection;
  previewMode: PreviewMode;
};

export type ThreadMeta = {
  standard: ThreadStandard;
  family: ThreadFamily;
  form: ThreadForm;
  angle: 55 | 60;
  sealingMode: 'thread' | 'face' | 'dryseal';
  titleKey: string;
  descriptionKey: string;
};

export type PreviewCallout = {
  id: string;
  diagnostic: DiagnosticCode;
  tone: CompatibilityLevel | 'info';
  x: number;
  y: number;
};

export type ThreadGeometry = {
  standard: ThreadStandard;
  gender: ThreadGender;
  family: ThreadFamily;
  form: ThreadForm;
  angle: 55 | 60;
  size: ThreadSize;
  sizeScale: number;
  threadPitch: number;
  outerDiameter: number;
  innerDiameter: number;
  length: number;
};

export type PreviewModel = {
  male: ThreadGeometry;
  female: ThreadGeometry;
  engagement: {
    startX: number;
    endX: number;
    width: number;
  };
  sealZone: {
    startX: number;
    endX: number;
    mode: SealingMode;
  };
  diagnostics: PreviewCallout[];
  overlapAllowed: boolean;
  mismatchBands: DiagnosticCode[];
};

export type MatrixCell = {
  maleStandard: ThreadStandard;
  femaleStandard: ThreadStandard;
  result: CompatibilityResult;
};
