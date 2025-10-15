import { match } from 'ts-pattern';
import { en } from './en';
import { cs } from './cs';
import { Location, Quality, ResourceType } from '../types';

export type LangCode = 'en' | 'cs';
const langs = { en, cs };

type Langs = typeof langs;
type CurrentLang = keyof Langs;
type TranslationTree = Langs[CurrentLang];

export type DotPaths<T> = {
  [K in keyof T & string]:
  T[K] extends Record<string, unknown>
  ? `${K}` | `${K}.${DotPaths<T[K]>}`
  : `${K}`;
}[keyof T & string];

type DeepValue<T, P extends string> =
  P extends `${infer K}.${infer Rest}`
  ? K extends keyof T
  ? DeepValue<T[K], Rest>
  : never
  : P extends keyof T
  ? T[P]
  : never;

let currentLang: LangCode = 'cs';

export function setLang(lang: LangCode) {
  currentLang = lang;
}

function interpolate(str: string, vars?: Record<string, unknown>): string {
  if (!vars) return str;
  return str.replace(/\{\{(.*?)\}\}/g, (_, key) =>
    String(vars[key.trim()] ?? '')
  );
}

export function t<K extends DotPaths<TranslationTree>>(
  key: K,
  vars?: Record<string, unknown>
): DeepValue<TranslationTree, K> extends string ? string : string {
  const lang = langs[currentLang];
  const parts = key.split('.') as string[];

  let node: unknown = lang;
  for (const p of parts) {
    if (typeof node !== 'object' || node === null) return key;
    node = (node as Record<string, unknown>)[p];
  }

  if (!node) return key;

  if (vars?.count !== undefined && typeof node === 'object' && node !== null) {
    const rules = new Intl.PluralRules(currentLang);
    const category = rules.select(vars.count as number);
    const pluralNode = node as Record<string, string>;

    const form = match(category)
      .with('zero', () => pluralNode.zero)   // 0
      .with('one', () => pluralNode.one)     // 1
      .with('two', () => pluralNode.two)     // 2
      .with('few', () => pluralNode.few)     // 2-4
      .with('many', () => pluralNode.many)   // 5-
      .with('other', () => pluralNode.other) // fallback
      .exhaustive();
    return interpolate(form ?? pluralNode.other ?? '', vars);
  }

  return typeof node === 'string' ? interpolate(node, vars) : key;
}

function translateSpecial<
  Section extends keyof TranslationTree, 
  Item extends keyof TranslationTree[Section], 
>(section: Section, item: Item) {
  return t(`${section}.${item as string}` as DotPaths<TranslationTree>)
}

export function tQuality(quality: Quality) {
  return translateSpecial('resourceQuality', quality);
}

export function tPlanet(planet: Location) {
  return translateSpecial('planets', planet);
}

export function tResource(type: ResourceType) {
  return translateSpecial('resourceType', type);
}