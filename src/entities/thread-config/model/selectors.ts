import { buildMatrix } from '../lib/build-matrix';
import { deriveThreadGeometry } from '../lib/derive-thread-geometry';
import { deriveVisualDiagnostics } from '../lib/derive-visual-diagnostics';
import { evaluateCompatibility } from '../lib/evaluate-compatibility';
import type {
  MatrixCell,
  PreviewModel,
  ThreadConfiguratorState,
  ThreadFamily,
  ThreadStandard,
} from './types';

export const selectCompatibilityResult = (state: ThreadConfiguratorState) =>
  evaluateCompatibility(state.male, state.female);

export const selectPreviewModel = (
  state: ThreadConfiguratorState,
): PreviewModel => deriveThreadGeometry(state.male, state.female, selectCompatibilityResult(state));

export const selectDiagnostics = (state: ThreadConfiguratorState) =>
  deriveVisualDiagnostics(selectPreviewModel(state));

export const selectMatrixData = (state: ThreadConfiguratorState): MatrixCell[] =>
  buildMatrix(state.male.size);

export const selectLocalizedThreadLabels = (
  standards: ThreadStandard[],
  mapper: (standard: ThreadStandard) => string,
) => standards.map((standard) => ({ standard, label: mapper(standard) }));

export const selectAssemblySummary = (state: ThreadConfiguratorState) => {
  const result = selectCompatibilityResult(state);
  const preview = selectPreviewModel(state);

  return {
    result,
    preview,
    diagnostics: selectDiagnostics(state),
    matrix: selectMatrixData(state),
  };
};

export const filterStandardsByFamilies = (
  standards: ThreadStandard[],
  familyFilter: ThreadFamily[],
  familyOf: (standard: ThreadStandard) => ThreadFamily,
) => {
  if (familyFilter.length === 0) {
    return standards;
  }

  return standards.filter((standard) => familyFilter.includes(familyOf(standard)));
};
