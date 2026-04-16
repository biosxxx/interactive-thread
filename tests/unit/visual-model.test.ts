import { describe, expect, it } from 'vitest';
import { deriveThreadGeometry } from '@/entities/thread-config/lib/derive-thread-geometry';
import { deriveVisualDiagnostics } from '@/entities/thread-config/lib/derive-visual-diagnostics';
import { evaluateCompatibility } from '@/entities/thread-config/lib/evaluate-compatibility';

describe('visual derivation', () => {
  it('creates diagnostics from incompatibility reasons', () => {
    const result = evaluateCompatibility(
      { standard: 'NPT', gender: 'male', size: '1/2' },
      { standard: 'G', gender: 'female', size: '1/2' },
    );
    const model = deriveThreadGeometry(
      { standard: 'NPT', gender: 'male', size: '1/2' },
      { standard: 'G', gender: 'female', size: '1/2' },
      result,
    );
    const diagnostics = deriveVisualDiagnostics(model);

    expect(model.mismatchBands).toContain('angle-mismatch');
    expect(diagnostics[0]).toHaveProperty('width');
    expect(model.overlapAllowed).toBe(true);
  });

  it('keeps seal zone inside the preview envelope', () => {
    const result = evaluateCompatibility(
      { standard: 'R', gender: 'male', size: '1/2' },
      { standard: 'Rc', gender: 'female', size: '1/2' },
    );
    const model = deriveThreadGeometry(
      { standard: 'R', gender: 'male', size: '1/2' },
      { standard: 'Rc', gender: 'female', size: '1/2' },
      result,
    );

    expect(model.engagement.endX).toBeGreaterThan(model.engagement.startX);
    expect(model.sealZone.endX).toBeGreaterThan(model.sealZone.startX);
    expect(model.sealZone.mode).toBe('thread');
  });
});
