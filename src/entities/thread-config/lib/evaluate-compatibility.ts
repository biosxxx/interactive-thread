import { classifySealing } from './classify-sealing';
import type { CompatibilityResult, ThreadSelection } from '../model/types';

const base = (
  payload: Omit<CompatibilityResult, 'sealingMode'>,
  male: ThreadSelection,
  female: ThreadSelection,
): CompatibilityResult => ({
  ...payload,
  sealingMode: classifySealing(male, female, {
    ...payload,
    sealingMode: 'none',
  }),
});

const isBspFamily = (standard: ThreadSelection['standard']) =>
  ['G', 'Rp', 'R', 'Rc'].includes(standard);

export const evaluateCompatibility = (
  male: ThreadSelection,
  female: ThreadSelection,
): CompatibilityResult => {
  if (male.size !== female.size) {
    return base(
      {
        level: 'no',
        notes: ['size-mismatch'],
        seal: [],
        adapters: [],
        standards: [],
        diagnostics: ['size-mismatch'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.gender !== 'male' || female.gender !== 'female') {
    return base(
      {
        level: 'no',
        notes: ['invalid-gender'],
        seal: [],
        adapters: [],
        standards: [],
        diagnostics: ['nonstandard-engagement'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'R' && female.standard === 'Rc') {
    return base(
      {
        level: 'ok',
        notes: ['rule-r-rc'],
        seal: ['seal-thread-hemp', 'seal-thread-ptfe'],
        adapters: [],
        standards: ['ISO 7-1'],
        diagnostics: ['geometry-aligned', 'thread-seal-required'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'R' && female.standard === 'Rp') {
    return base(
      {
        level: 'ok',
        notes: ['rule-r-rp'],
        seal: ['seal-thread-ptfe', 'seal-thread-paste'],
        adapters: [],
        standards: ['ISO 7-1'],
        diagnostics: ['geometry-aligned', 'taper-parallel', 'thread-seal-required'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'G' && female.standard === 'G') {
    return base(
      {
        level: 'caution',
        notes: ['rule-g-g-1', 'rule-g-g-2'],
        seal: ['seal-face-gasket', 'seal-face-bonded', 'seal-face-oring'],
        adapters: ['adapter-g-to-r-rp'],
        standards: ['ISO 228-1'],
        diagnostics: ['face-seal-required'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'G' && female.standard === 'Rp') {
    return base(
      {
        level: 'caution',
        notes: ['rule-g-rp-1', 'rule-g-rp-2'],
        seal: ['seal-face-gasket', 'seal-face-bonded', 'seal-face-oring'],
        adapters: ['adapter-g-male-to-r-male'],
        standards: ['ISO 228-1', 'ISO 7-1 (limited)'],
        diagnostics: ['taper-parallel', 'face-seal-required'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'R' && female.standard === 'G') {
    return base(
      {
        level: 'caution',
        notes: ['rule-r-g-1', 'rule-r-g-2'],
        seal: ['seal-face-gasket', 'seal-face-bonded'],
        adapters: ['adapter-g-to-r-rp'],
        standards: ['ISO 7-1', 'ISO 228-1'],
        diagnostics: ['taper-parallel', 'face-seal-required', 'nonstandard-engagement'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'NPT' && female.standard === 'NPT') {
    return base(
      {
        level: 'ok',
        notes: ['rule-npt-npt'],
        seal: ['seal-thread-ptfe', 'seal-thread-paste'],
        adapters: [],
        standards: ['ASME B1.20.1'],
        diagnostics: ['geometry-aligned', 'thread-seal-required'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'NPTF' && female.standard === 'NPTF') {
    return base(
      {
        level: 'ok',
        notes: ['rule-nptf-nptf'],
        seal: ['seal-thread-lubricant'],
        adapters: [],
        standards: ['SAE J476', 'ASME B1.20.3'],
        diagnostics: ['geometry-aligned', 'dryseal-capable'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'NPTF' && female.standard === 'NPT') {
    return base(
      {
        level: 'caution',
        notes: ['rule-nptf-npt'],
        seal: ['seal-thread-ptfe', 'seal-thread-paste'],
        adapters: [],
        standards: ['SAE Practice'],
        diagnostics: ['thread-seal-required'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if (male.standard === 'NPT' && female.standard === 'NPTF') {
    return base(
      {
        level: 'caution',
        notes: ['rule-npt-nptf'],
        seal: ['seal-thread-ptfe', 'seal-thread-paste'],
        adapters: [],
        standards: ['SAE Practice'],
        diagnostics: ['thread-seal-required'],
        adapterRequired: false,
      },
      male,
      female,
    );
  }

  if ((male.standard === 'NPT' || male.standard === 'NPTF') && isBspFamily(female.standard)) {
    return base(
      {
        level: 'no',
        notes: ['rule-npt-bsp'],
        seal: ['seal-use-adapter'],
        adapters: ['adapter-npt-bsp'],
        standards: ['ASME B1.20.1', 'ISO 7-1', 'ISO 228-1'],
        diagnostics: ['angle-mismatch', 'adapter-required', 'nonstandard-engagement'],
        adapterRequired: true,
      },
      male,
      female,
    );
  }

  if (isBspFamily(male.standard) && (female.standard === 'NPT' || female.standard === 'NPTF')) {
    return base(
      {
        level: 'no',
        notes: ['rule-bsp-npt'],
        seal: ['seal-use-adapter'],
        adapters: ['adapter-bsp-npt'],
        standards: ['ASME B1.20.1', 'ISO 7-1', 'ISO 228-1'],
        diagnostics: ['angle-mismatch', 'adapter-required', 'nonstandard-engagement'],
        adapterRequired: true,
      },
      male,
      female,
    );
  }

  if (male.standard === 'G' && female.standard === 'Rc') {
    return base(
      {
        level: 'no',
        notes: ['rule-g-rc'],
        seal: ['seal-use-adapter'],
        adapters: ['adapter-g-to-r'],
        standards: ['ISO 7-1', 'ISO 228-1'],
        diagnostics: ['taper-parallel', 'adapter-required'],
        adapterRequired: true,
      },
      male,
      female,
    );
  }

  return base(
    {
      level: 'no',
      notes: ['rule-default'],
      seal: ['seal-use-adapter'],
      adapters: ['adapter-consider'],
      standards: [],
      diagnostics: ['adapter-required'],
      adapterRequired: true,
    },
    male,
    female,
  );
};
