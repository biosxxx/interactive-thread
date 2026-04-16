import { threadConfiguratorStateSchema } from './schema';
import type { ThreadConfiguratorState } from './types';

export const DEFAULT_STATE: ThreadConfiguratorState = threadConfiguratorStateSchema.parse({
  language: 'en',
  male: {
    standard: 'R',
    gender: 'male',
    size: '1/2',
  },
  female: {
    standard: 'Rc',
    gender: 'female',
    size: '1/2',
  },
  previewMode: 'section',
});
