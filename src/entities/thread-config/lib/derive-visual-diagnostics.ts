import type { PreviewModel } from '../model/types';

export const deriveVisualDiagnostics = (model: PreviewModel) =>
  model.diagnostics.map((callout) => ({
    ...callout,
    width: callout.diagnostic.length * 7 + 26,
  }));
