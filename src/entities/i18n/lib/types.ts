import type {
  AdapterSuggestionId,
  DiagnosticCode,
  Language,
  NoteCode,
  SealSuggestionId,
  ThreadFamily,
  ThreadSelection,
  ThreadStandard,
} from '@/entities/thread-config/model/types';

export type LocaleDictionary = {
  language: Language;
  meta: {
    title: string;
    description: string;
  };
  shell: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  controls: {
    languageLabel: string;
    previewMode: string;
    maleStandard: string;
    maleSize: string;
    femaleStandard: string;
    femaleSize: string;
    previewSection: string;
    previewTechnical: string;
    matrix: string;
    help: string;
    standards: string;
    familyFilter: string;
    clickToApply: string;
  };
  preview: {
    title: string;
    subtitle: string;
    assemblyDirection: string;
    engagement: string;
    sectionView: string;
    technicalView: string;
    male: string;
    female: string;
    sealZone: string;
    centerline: string;
    overlapBlocked: string;
    fitEnvelope: string;
  };
  panels: {
    compatibility: string;
    why: string;
    sealing: string;
    adapter: string;
    standards: string;
    fieldNotes: string;
    diagnostics: string;
    matrixLegend: string;
    helpTitle: string;
    helpSubtitle: string;
    compatiblePair: string;
  };
  legend: {
    ok: string;
    caution: string;
    no: string;
  };
  standards: Record<ThreadStandard, { label: string; short: string; blurb: string }>;
  families: Record<ThreadFamily, string>;
  diagnostics: Record<DiagnosticCode, { label: string; description: string }>;
  notes: Record<NoteCode, (selection: { male: ThreadSelection; female: ThreadSelection }) => string>;
  seals: Record<SealSuggestionId, string>;
  adapters: Record<AdapterSuggestionId, string>;
  helpSections: Array<{
    title: string;
    body: string;
  }>;
  empty: {
    none: string;
  };
};
