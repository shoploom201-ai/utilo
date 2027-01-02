import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, existsSync } from 'node:fs';

// 블로그 글이 하나도 없는 언어의 /xx/blog/ 목록은 noindex 이므로 사이트맵에서도 뺍니다.
const blogDir = './src/content/blog';
const blogLangs = new Set(
  existsSync(blogDir)
    ? readdirSync(blogDir, { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) => readdirSync(`${blogDir}/${d.name}`).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')))
    : [],
);

// 검색 색인 대상 언어 (src/i18n/index.ts 의 indexedLocales 와 같게). 나머지 언어 페이지는 사이트맵에서 뺍니다.
const INDEXED = new Set(['ko', 'en']);
// 검색에서 뺀 페이지 (페이지는 남아 있고 noindex). 라디오: 2027-01-02 결정. 주소는 src/i18n/seo.ts radioSeo 의 ko·en slug.
const NOINDEX_PATHS = new Set(['/en/japanese-radio/', '/en/korean-radio/', '/en/spanish-radio/', '/ko/스페인어-라디오/', '/ko/일본어-라디오/', '/ko/영어-라디오/']);
const pathOf = (page) => { try { return decodeURIComponent(new URL(page).pathname); } catch { return ''; } };
const langOf = (page) => page.match(/^https?:\/\/[^/]+\/([a-z]{2}(?:-[a-z]+)?)\//)?.[1];

// 사이트 주소. 나중에 개인 도메인을 연결하면 여기를 바꾸세요. canonical·hreflang·sitemap 주소가 모두 이 값을 씁니다.
export default defineConfig({
  site: 'https://kitwise.uk',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => { const l = langOf(page); if (l && !INDEXED.has(l)) return false; if (NOINDEX_PATHS.has(pathOf(page))) return false; const m = page.match(/\/([a-z-]+)\/blog\/$/); return !m || blogLangs.has(m[1]); } })],
  // hls.js(라디오 HLS 재생, 약 570KB)는 버튼을 누를 때만 따로 받는 파일이라 크기 경고 기준을 올림
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
