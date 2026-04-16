import { SIZE_SCALE_MAP, THREAD_META } from '../model/catalogs';
import type {
  CompatibilityResult,
  DiagnosticCode,
  PreviewModel,
  ThreadGeometry,
  ThreadSelection,
} from '../model/types';

const buildGeometry = (selection: ThreadSelection): ThreadGeometry => {
  const meta = THREAD_META[selection.standard];
  const sizeScale = SIZE_SCALE_MAP[selection.size];
  const taperDelta = meta.form === 'tapered' ? 18 : 0;

  return {
    standard: selection.standard,
    gender: selection.gender,
    family: meta.family,
    form: meta.form,
    angle: meta.angle,
    size: selection.size,
    sizeScale,
    threadPitch: 8 + Math.round(sizeScale * 5),
    outerDiameter: 78 + sizeScale * 28,
    innerDiameter: 58 + sizeScale * 18 - taperDelta * 0.2,
    length: 188 + sizeScale * 18,
  };
};

const mismatchBands = (result: CompatibilityResult): DiagnosticCode[] =>
  result.diagnostics.filter((diagnostic) =>
    ['size-mismatch', 'angle-mismatch', 'taper-parallel', 'adapter-required'].includes(diagnostic),
  );

export const deriveThreadGeometry = (
  male: ThreadSelection,
  female: ThreadSelection,
  result: CompatibilityResult,
): PreviewModel => {
  const maleGeometry = buildGeometry(male);
  const femaleGeometry = buildGeometry(female);
  const overlapWidth = result.level === 'no' ? 52 : result.level === 'caution' ? 92 : 112;
  const sealStart = result.sealingMode === 'face' ? 312 : 246;
  const sealEnd = result.sealingMode === 'face' ? 340 : 306;

  return {
    male: maleGeometry,
    female: femaleGeometry,
    engagement: {
      startX: 214,
      endX: 214 + overlapWidth,
      width: overlapWidth,
    },
    sealZone: {
      startX: sealStart,
      endX: sealEnd,
      mode: result.sealingMode,
    },
    diagnostics: result.diagnostics.map((diagnostic, index) => ({
      id: `${diagnostic}-${index}`,
      diagnostic,
      tone:
        diagnostic === 'geometry-aligned' || diagnostic === 'dryseal-capable'
          ? result.level === 'ok'
            ? 'ok'
            : 'info'
          : result.level,
      x: 26 + (index % 2) * 176,
      y: 22 + Math.floor(index / 2) * 32,
    })),
    overlapAllowed: result.level !== 'no' || result.diagnostics.includes('nonstandard-engagement'),
    mismatchBands: mismatchBands(result),
  };
};
