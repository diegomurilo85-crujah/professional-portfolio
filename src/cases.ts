import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export const slugOf = (e: CollectionEntry<'cases'>) => e.id.split('/')[1];

export async function getCases(lang: Lang) {
  const all = await getCollection('cases', (e) => e.id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}
