import { en } from '../locales/en';
import { et } from '../locales/et';
import { ru } from '../locales/ru';
import type { LocaleDictionary } from './types';
import type { Language } from '@/entities/thread-config/model/types';

const dictionaries: Record<Language, LocaleDictionary> = {
  en,
  ru,
  et,
};

export const getDictionary = (language: Language) => dictionaries[language];
