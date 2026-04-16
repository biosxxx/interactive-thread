import { describe, expect, it } from 'vitest';
import { evaluateCompatibility } from '@/entities/thread-config/lib/evaluate-compatibility';

describe('evaluateCompatibility', () => {
  it('marks size mismatch as incompatible', () => {
    const result = evaluateCompatibility(
      { standard: 'R', gender: 'male', size: '1/2' },
      { standard: 'Rc', gender: 'female', size: '3/4' },
    );

    expect(result.level).toBe('no');
    expect(result.notes).toContain('size-mismatch');
  });

  it('keeps R to Rc as compatible', () => {
    const result = evaluateCompatibility(
      { standard: 'R', gender: 'male', size: '1/2' },
      { standard: 'Rc', gender: 'female', size: '1/2' },
    );

    expect(result.level).toBe('ok');
    expect(result.diagnostics).toContain('thread-seal-required');
  });

  it('keeps R to Rp as compatible', () => {
    const result = evaluateCompatibility(
      { standard: 'R', gender: 'male', size: '1/2' },
      { standard: 'Rp', gender: 'female', size: '1/2' },
    );

    expect(result.level).toBe('ok');
    expect(result.diagnostics).toContain('taper-parallel');
  });

  it('marks G to G as caution', () => {
    const result = evaluateCompatibility(
      { standard: 'G', gender: 'male', size: '1/2' },
      { standard: 'G', gender: 'female', size: '1/2' },
    );

    expect(result.level).toBe('caution');
    expect(result.diagnostics).toContain('face-seal-required');
  });

  it('marks NPT to BSP as incompatible', () => {
    const result = evaluateCompatibility(
      { standard: 'NPT', gender: 'male', size: '1/2' },
      { standard: 'G', gender: 'female', size: '1/2' },
    );

    expect(result.level).toBe('no');
    expect(result.diagnostics).toContain('angle-mismatch');
    expect(result.adapterRequired).toBe(true);
  });

  it('marks NPTF to NPT as caution', () => {
    const result = evaluateCompatibility(
      { standard: 'NPTF', gender: 'male', size: '1/2' },
      { standard: 'NPT', gender: 'female', size: '1/2' },
    );

    expect(result.level).toBe('caution');
    expect(result.sealingMode).toBe('thread');
  });
});
