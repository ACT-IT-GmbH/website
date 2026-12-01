import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

// lastmod: Blogbeiträge über pubDate, Seiten über den letzten Commit der Quelldatei (braucht fetch-depth: 0 im Workflow).
const lastmod = (url) => {
  const path = new URL(url).pathname.replace(/^\/|\/$/g, '');
  const post = `src/content/blog/${path.replace(/^blog\//, '')}.md`;
  if (path.startsWith('blog/') && existsSync(post)) {
    const m = readFileSync(post, 'utf8').match(/^pubDate:\s*["']?([^"'\n]+)/m);
    return m ? new Date(m[1]).toISOString() : undefined;
  }
  const file = [`src/pages/${path || 'index'}.astro`, `src/pages/${path}/index.astro`].find(existsSync);
  if (!file) return undefined;
  try { return execFileSync('git', ['log', '-1', '--format=%cI', '--', path === 'blog' ? 'src/content/blog' : file], { encoding: 'utf8' }).trim() || undefined; } catch { return undefined; }
};

export default defineConfig({
  site: 'https://act-it.eu',
  integrations: [sitemap({ filter: (page) => !/\/(impressum|datenschutz)\/$/.test(page), serialize: (item) => ({ ...item, lastmod: lastmod(item.url) }) })],
  build: { inlineStylesheets: 'auto' },
  markdown: { shikiConfig: { theme: 'github-light' } },
  // Old blog paths from the Jekyll site; GitHub Pages cannot send 301s, so Astro emits meta-refresh pages.
  redirects: {
    '/apex/': '/blog/',
    '/apex/apex-anwendung-importen-und-exportieren/': '/blog/apex-anwendung-importen-und-exportieren/',
    '/apex/apex-master-interactive-report-detail/': '/blog/apex-master-interactive-report-detail/',
    '/apex/check-inside-your-apex-application-if/': '/blog/check-apex-debug-mode/',
    '/apex/copy-and-paste-to-clipboard/': '/blog/copy-and-paste-to-clipboard/',
    '/apex/create-apexcollection-and-select-data/': '/blog/create-apexcollection-and-select-data/',
    '/apex/enable-save-button-on-form-change/': '/blog/enable-save-button-on-form-change/',
    '/apex/generierung-von-bitlisten-mit-hilfe-von/': '/blog/generierung-von-bitlisten-mit-hilfe-von/',
    '/apex/importing-xml-file-with-invalid/': '/blog/importing-xml-file-with-invalid/',
    '/apex/Interactive-grid-after-update-trigger/': '/blog/interactive-grid-after-update-trigger/',
    '/apex/interactive-grid-after-update-trigger/': '/blog/interactive-grid-after-update-trigger/',
    '/apex/interactive-grid-automatic-position-number/': '/blog/interactive-grid-automatic-position-number/',
    '/apex/interactive-grid-validation-check-for-duplicated-column-entries/': '/blog/interactive-grid-validation-check-for-duplicated-column-entries-over-a/',
    '/apex/interactive-report-standard-column/': '/blog/',
    '/apex/oracle-sql-calculate-amount-of-workdays/': '/blog/oracle-sql-calculate-amount-of-workdays/',
    '/apex/set-apex-application-name-for-dev-test/': '/blog/set-apex-application-name-for-dev-test-prod/',
    '/apex/show-all-views-including-specific-string/': '/blog/show-all-views-including-specific-string/',
    '/apex/sql-calculate-past-time-between-two/': '/blog/sql-calculate-past-time-between-two/',
    '/apex/sql-developer-quick-outline-with-sql/': '/blog/sql-developer-quick-outline-with-sql/',
    '/apex/using-dynamic-tooltips-in-your/': '/blog/using-dynamic-tooltips-in-your/',
  },
});
