import { z } from 'zod';

export const threadStandardSchema = z.enum(['G', 'Rp', 'R', 'Rc', 'NPT', 'NPTF']);
export const threadGenderSchema = z.enum(['male', 'female']);
export const threadSizeSchema = z.enum([
  '1/8',
  '1/4',
  '3/8',
  '1/2',
  '3/4',
  '1',
  '1-1/4',
  '1-1/2',
  '2',
]);
export const languageSchema = z.enum(['en', 'ru', 'et']);
export const previewModeSchema = z.enum(['section', 'technical']);

export const threadSelectionSchema = z.object({
  standard: threadStandardSchema,
  gender: threadGenderSchema,
  size: threadSizeSchema,
});

export const threadConfiguratorStateSchema = z.object({
  language: languageSchema,
  male: threadSelectionSchema,
  female: threadSelectionSchema,
  previewMode: previewModeSchema,
});
