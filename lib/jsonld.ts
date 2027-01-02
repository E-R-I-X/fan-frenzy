// What each page is, in the form search engines and AI assistants read (schema.org). Only says things the page itself says.
import type { FamilyInfo } from './families';
import { HOME_FAQ } from './homefaq';
import { HOME_DESCRIPTION, LIST_DESCRIPTION, LIST_TITLE, quizDescription, quizTitle, SITE_URL } from './seo';
import { SOCIALS } from './socials';
import type { ShowConfig } from './types';

type Data = Record<string, unknown>;

const SITE = { '@id': `${SITE_URL}/#site` };
const MAKER = { '@id': `${SITE_URL}/#maker` };

function crumbs(steps: { name: string; path: string }[]): Data {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: steps.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, item: `${SITE_URL}${s.path}` })),
  };
}

export function homeData(): Data {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', ...SITE, name: 'Fan Frenzy', url: `${SITE_URL}/`, description: HOME_DESCRIPTION, inLanguage: 'en', publisher: MAKER },
      { '@type': 'Organization', ...MAKER, name: 'Fan Frenzy', url: `${SITE_URL}/`, logo: `${SITE_URL}/icons/icon-512.png`, sameAs: SOCIALS.map((s) => s.url) },
      { '@type': 'FAQPage', mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}

/** /quizzes: the list of every quiz. */
export function listData(shows: Pick<ShowConfig, 'id' | 'name'>[]): Data {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: LIST_TITLE.replace(' | Fan Frenzy', ''),
        description: LIST_DESCRIPTION,
        url: `${SITE_URL}/quizzes`,
        inLanguage: 'en',
        isPartOf: SITE,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: shows.length,
          itemListElement: shows.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: `${m.name} quiz`, url: `${SITE_URL}/${m.id}` })),
        },
      },
      crumbs([{ name: 'Fan Frenzy', path: '/' }, { name: 'All quizzes', path: '/quizzes' }]),
    ],
  };
}

export function quizData(s: Pick<ShowConfig, 'id' | 'name' | 'kind' | 'place' | 'family' | 'questions'>): Data {
  const url = `${SITE_URL}/${s.id}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Quiz',
        '@id': `${url}#quiz`,
        name: quizTitle(s),
        description: quizDescription(s),
        url,
        about: { '@type': 'Thing', name: s.name },
        inLanguage: 'en',
        isAccessibleForFree: true,
        isPartOf: SITE,
        publisher: MAKER,
      },
      crumbs([{ name: 'Fan Frenzy', path: '/' }, ...(s.family ? [{ name: s.family.name, path: `/${s.family.id}` }] : []), { name: s.name, path: `/${s.id}` }]),
    ],
  };
}

export function familyData(info: Pick<FamilyInfo, 'id' | 'name' | 'seoTitle' | 'seoDescription'>, members: Pick<ShowConfig, 'id' | 'name'>[]): Data {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: info.seoTitle,
        description: info.seoDescription,
        url: `${SITE_URL}/${info.id}`,
        inLanguage: 'en',
        isPartOf: SITE,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: members.length,
          itemListElement: members.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: `${m.name} quiz`, url: `${SITE_URL}/${m.id}` })),
        },
      },
      crumbs([{ name: 'Fan Frenzy', path: '/' }, { name: info.name, path: `/${info.id}` }]),
    ],
  };
}

/** Safe inside a <script>: a "<" in the text can never close it. */
export function toJsonLd(data: Data): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
