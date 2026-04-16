import { THREAD_META } from '../model/catalogs';
import type { CompatibilityResult, SealingMode, ThreadSelection } from '../model/types';

export const classifySealing = (
  male: ThreadSelection,
  female: ThreadSelection,
  result: CompatibilityResult,
): SealingMode => {
  if (result.adapterRequired) {
    return 'adapter';
  }

  if (result.level === 'no') {
    return 'none';
  }

  const modes = [THREAD_META[male.standard].sealingMode, THREAD_META[female.standard].sealingMode];

  if (modes.includes('dryseal')) {
    return result.level === 'ok' ? 'dryseal' : 'thread';
  }

  if (modes.includes('face')) {
    return result.level === 'ok' && male.standard === 'R' && female.standard === 'Rp'
      ? 'thread'
      : 'face';
  }

  return 'thread';
};
