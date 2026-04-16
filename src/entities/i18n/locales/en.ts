import type { LocaleDictionary } from '../lib/types';

export const en: LocaleDictionary = {
  language: 'en',
  meta: {
    title: 'Interactive Thread Compatibility Configurator 2.0',
    description:
      'CAD-style configurator for BSP, BSPT, NPT, and NPTF thread compatibility with technical preview, diagnostics, and matrix mode.',
  },
  shell: {
    eyebrow: 'Engineering Visual Configurator',
    title: 'Interactive Thread Compatibility Configurator 2.0',
    subtitle:
      'Evaluate BSP, BSPT, NPT, and NPTF pairs through geometry, sealing logic, and visual diagnostics instead of a plain status only.',
  },
  controls: {
    languageLabel: 'Language',
    previewMode: 'Preview mode',
    maleStandard: 'Male standard',
    maleSize: 'Male size',
    femaleStandard: 'Female standard',
    femaleSize: 'Female size',
    previewSection: 'Section view',
    previewTechnical: 'Technical view',
    matrix: 'Matrix',
    help: 'Engineering notes',
    standards: 'Standard catalog',
    familyFilter: 'Family filter',
    clickToApply: 'Click a matrix cell to apply that pair.',
  },
  preview: {
    title: 'Live Thread Pairing Preview',
    subtitle:
      'Preview shows angle, taper, engagement zone, sealing seat, and mismatch overlays for the active pair.',
    assemblyDirection: 'Assembly direction',
    engagement: 'Engagement zone',
    sectionView: 'Section View',
    technicalView: 'Technical Simplified View',
    male: 'Male body',
    female: 'Female body',
    sealZone: 'Sealing zone',
    centerline: 'Centerline',
    overlapBlocked: 'Blocked overlap',
    fitEnvelope: 'Fit envelope',
  },
  panels: {
    compatibility: 'Compatibility',
    why: 'Why',
    sealing: 'Sealing',
    adapter: 'Adapter',
    standards: 'Standards',
    fieldNotes: 'Field notes',
    diagnostics: 'Diagnostics',
    matrixLegend: 'Legend',
    helpTitle: 'Engineering Reference',
    helpSubtitle:
      'Use the matrix for quick pair lookup and the cards below for the underlying sealing and geometry principles.',
    compatiblePair: 'Selected pair',
  },
  legend: {
    ok: 'Compatible',
    caution: 'Compatible with caution',
    no: 'Incompatible',
  },
  standards: {
    G: {
      label: 'G / BSPP (ISO 228)',
      short: 'G',
      blurb: 'Parallel BSP thread. Seals on a face, washer, gasket, or O-ring rather than on the thread flank.',
    },
    Rp: {
      label: 'Rp / BSPP female (ISO 7-1)',
      short: 'Rp',
      blurb: 'Internal parallel BSP thread intended for pressure-tight joints with a taper male thread.',
    },
    R: {
      label: 'R / BSPT male (ISO 7-1)',
      short: 'R',
      blurb: 'External tapered BSP thread. Standard taper male for pressure-tight thread sealing.',
    },
    Rc: {
      label: 'Rc / BSPT female (ISO 7-1)',
      short: 'Rc',
      blurb: 'Internal tapered BSP thread used for pressure-tight tapered thread engagement.',
    },
    NPT: {
      label: 'NPT (ASME B1.20.1)',
      short: 'NPT',
      blurb: '60° tapered pipe thread. Standard seal is achieved with thread sealant.',
    },
    NPTF: {
      label: 'NPTF / Dryseal',
      short: 'NPTF',
      blurb: 'Dryseal 60° tapered pipe thread intended for metal-to-metal sealing when machined correctly.',
    },
  },
  families: {
    BSP: 'BSP family',
    NPT: 'NPT family',
  },
  diagnostics: {
    'geometry-aligned': {
      label: 'GEOMETRY ALIGNED',
      description: 'Thread angle and form align for standard engagement.',
    },
    'size-mismatch': {
      label: 'SIZE MISMATCH',
      description: 'Nominal thread sizes do not match. Standard assembly is not allowed.',
    },
    'angle-mismatch': {
      label: 'ANGLE MISMATCH',
      description: '55° BSP and 60° NPT profiles do not seal or load correctly together.',
    },
    'taper-parallel': {
      label: 'TAPER / PARALLEL',
      description: 'Geometry mixes tapered and parallel bodies, so sealing depends on the specific port design.',
    },
    'thread-seal-required': {
      label: 'THREAD SEAL REQUIRED',
      description: 'Seal is achieved on the thread using PTFE tape, paste, or liquid sealant.',
    },
    'face-seal-required': {
      label: 'FACE SEAL REQUIRED',
      description: 'Thread only positions the fitting. Sealing must happen on a washer, gasket, or O-ring seat.',
    },
    'adapter-required': {
      label: 'ADAPTER REQUIRED',
      description: 'Standard-compliant assembly requires a thread conversion adapter.',
    },
    'dryseal-capable': {
      label: 'DRYSEAL CAPABLE',
      description: 'Proper NPTF machining can seal metal-to-metal without added sealant.',
    },
    'nonstandard-engagement': {
      label: 'NONSTANDARD ENGAGEMENT',
      description: 'Partial mechanical engagement may be possible, but it is not a standard-compliant joint.',
    },
  },
  notes: {
    'size-mismatch': ({ male, female }) =>
      `Size mismatch: ${male.size}" male cannot be paired with ${female.size}" female.`,
    'invalid-gender': () => 'Internal configuration error: invalid thread gender pairing.',
    'rule-r-rc': () => 'Standard BSPT tapered pair: R male into Rc female.',
    'rule-r-rp': () => 'Allowed by ISO 7-1: R taper male into Rp parallel female with thread sealing.',
    'rule-g-g-1': () => 'Parallel BSPP threads center the parts, but the seal is not made on the thread.',
    'rule-g-g-2': () => 'A flat gasket, bonded seal, or O-ring seat is required on the mating face.',
    'rule-g-rp-1': () => 'Thread engagement is possible, but sealing still does not happen on the thread itself.',
    'rule-g-rp-2': () => 'Use a face seal only when the female port provides the correct sealing seat.',
    'rule-r-g-1': () => 'The pair can engage mechanically, but G ports are not intended for thread sealing.',
    'rule-r-g-2': () => 'Use only when a flat face and gasket or bonded seal are provided.',
    'rule-npt-npt': () => 'Standard NPT tapered pair with thread sealant.',
    'rule-nptf-nptf': () => 'Standard NPTF dryseal pair with metal-to-metal sealing when machined correctly.',
    'rule-nptf-npt': () => 'NPTF into NPT engages, but dryseal is not guaranteed. Use sealant.',
    'rule-npt-nptf': () => 'NPT into NPTF engages, but dryseal is not achieved. Use sealant.',
    'rule-npt-bsp': () =>
      'NPT 60° and BSP 55° threads differ in angle and pitch. Partial engagement may occur, but seal and strength are not standard-compliant.',
    'rule-bsp-npt': () =>
      'BSP 55° and NPT 60° threads are incompatible by standard even if a few turns appear to engage.',
    'rule-g-rc': () => 'G parallel male into Rc tapered female is non-standard and will not provide a reliable seal.',
    'rule-default': () => 'No standard pair is defined for this combination. Use an adapter or change the pair.',
  },
  seals: {
    'seal-thread-hemp': 'Seal on the thread with hemp and paste when that method fits the field practice.',
    'seal-thread-ptfe': 'Use PTFE tape or equivalent thread-seal medium.',
    'seal-thread-paste': 'Use pipe joint compound or liquid sealant suitable for the service.',
    'seal-thread-lubricant': 'No sealant per standard; only minimal assembly lubricant is acceptable.',
    'seal-face-gasket': 'Use a flat gasket or washer on the sealing face.',
    'seal-face-bonded': 'Use a bonded seal or metal washer with elastomer insert.',
    'seal-face-oring': 'Use an O-ring seat if the port or fitting provides it.',
    'seal-use-adapter': 'Do not rely on sealant alone. Change geometry with a proper adapter.',
  },
  adapters: {
    'adapter-g-to-r-rp': 'If no face-seal seat exists, use a G to R/Rp adapter.',
    'adapter-g-male-to-r-male': 'Prefer a G male to R male adapter when the female port lacks a sealing face.',
    'adapter-npt-bsp': 'Use an NPT to BSP conversion adapter.',
    'adapter-bsp-npt': 'Use a BSP to NPT conversion adapter.',
    'adapter-g-to-r': 'Use a G to R conversion insert or adapter.',
    'adapter-consider': 'Consider an adapter or a different standard pair.',
  },
  helpSections: [
    {
      title: 'Thread family basics',
      body: 'BSP threads use a 55° profile. NPT and NPTF use a 60° profile. That angle difference is the main reason direct BSP ↔ NPT joints are non-standard.',
    },
    {
      title: 'Taper vs parallel',
      body: 'Tapered threads can create a seal on the thread itself. Parallel BSPP threads usually only position the parts and require a face seal.',
    },
    {
      title: 'Sealing principles',
      body: 'R/Rc and NPT typically rely on sealant or thread deformation. G / BSPP needs a washer, gasket, bonded seal, or O-ring on a face seat.',
    },
    {
      title: 'Adapter use cases',
      body: 'If geometry, angle, or sealing mode does not align, an adapter should change the standard instead of forcing a partial fit.',
    },
  ],
  empty: {
    none: 'None',
  },
};
