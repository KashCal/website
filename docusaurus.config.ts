import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Dark-mode code on the site's own dark teal, so blocks read as part of the page.
const darkCodeTheme = {
  ...prismThemes.palenight,
  plain: {...prismThemes.palenight.plain, backgroundColor: '#15201e'},
};

// The one organization every OneKash Labs site points to, defined on onekash.org.
const ORG = {
  '@type': 'Organization',
  '@id': 'https://onekash.org/#org',
  name: 'OneKash Labs',
  url: 'https://onekash.org',
};

const config: Config = {
  title: 'KashCal',
  tagline: 'One App. All Your Calendars.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // Unified site at the root domain: landing at /, docs at /docs, features at
  // /features, blog at /blog. Deployed into KashCal/website during the gated
  // cutover. Preview locally with `npm run serve` (serves from root).
  url: 'https://kashcal.onekash.org',
  baseUrl: '/',

  organizationName: 'KashCal',
  projectName: 'website',
  // GitHub Pages serves /path/index.html at /path/ and 301-redirects /path to
  // it, so canonical URLs, the sitemap and internal links use the slash form.
  // Without the slash every one of them would point at a redirect.
  trailingSlash: true,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  headTags: [
    // PWA manifest: lets browsers offer "Add to Home Screen" and gives the
    // installed shortcut a proper name, icon, and theme color.
    {
      tagName: 'link',
      attributes: {rel: 'manifest', href: '/manifest.webmanifest'},
    },
    {
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', href: '/img/logo.png'},
    },
    // Address-bar / task-switcher tint on mobile, matched to the brand teal per
    // color scheme.
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#0e6e62',
        media: '(prefers-color-scheme: light)',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#0d1413',
        media: '(prefers-color-scheme: dark)',
      },
    },
    // Structured data: describe the app and the site so search engines can
    // build rich results and a sitelinks search box.
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'KashCal',
        operatingSystem: 'Android',
        // The app's minSdk is 31.
        softwareRequirements: 'Android 12 or later',
        // The public release the site documents; /docs-update sets it on every release.
        softwareVersion: '2026.12.01',
        applicationCategory: 'BusinessApplication',
        description:
          'Free, open-source calendar for Android. Sync iCloud and CalDAV, show the Google and Outlook calendars on your phone, and add holidays and birthdays. Private by default, no account required.',
        screenshot: [
          'https://kashcal.onekash.org/img/screenshots/event-form.webp',
          'https://kashcal.onekash.org/img/screenshots/insights-week.webp',
          'https://kashcal.onekash.org/img/screenshots/quick-add.webp',
        ],
        url: 'https://kashcal.onekash.org',
        downloadUrl: 'https://play.google.com/store/apps/details?id=org.onekash.kashcal',
        installUrl: 'https://play.google.com/store/apps/details?id=org.onekash.kashcal',
        // Tie this web entity to the store listings and source so search
        // engines connect the site, the Play listing, and the repo.
        sameAs: [
          'https://play.google.com/store/apps/details?id=org.onekash.kashcal',
          'https://f-droid.org/packages/org.onekash.kashcal/',
          'https://apt.izzysoft.de/fdroid/index/apk/org.onekash.kashcal',
          'https://github.com/KashCal/KashCal',
        ],
        license: 'https://www.apache.org/licenses/LICENSE-2.0',
        offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        author: ORG,
        publisher: ORG,
      }),
    },
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'KashCal',
        url: 'https://kashcal.onekash.org',
        publisher: ORG,
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://kashcal.onekash.org/search/?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      }),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/docs',
          showLastUpdateTime: true,
          editUrl: 'https://github.com/KashCal/website/tree/main/',
        },
        blog: {
          showReadingTime: true,
          blogTitle: 'KashCal Blog',
          blogDescription: 'Release notes, deep dives, and the roadmap for KashCal, the private, open-source Android calendar with no ads or tracking.',
          // Show every post in the sidebar (default caps at 5).
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'All posts',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/KashCal/website/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          createSitemapItems: async (params) => {
            const {defaultCreateSitemapItems, ...rest} = params;
            const items = await defaultCreateSitemapItems(rest);
            const base = 'https://kashcal.onekash.org';
            return items
              // The local-search page has no indexable content, and the blog's tag, author, archive
              // and page-2+ lists only repeat post titles; keep them out. /blog/ itself stays.
              .filter((item) => {
                const path = item.url.replace(base, '');
                return !/^\/(search|blog\/(tags|authors|archive|page)\/)/.test(path);
              })
              .map((item) => {
                // Sitemap URLs end in a slash (trailingSlash: true); compare without it.
                const path = item.url.replace(base, '').replace(/(.)\/$/, '$1') || '/';
                // Boost the pages we most want crawled and ranked.
                if (path === '/') return {...item, priority: 1.0};
                if (path.startsWith('/features')) return {...item, priority: 0.8};
                if (path === '/unscheduled-thoughts') return {...item, priority: 0.7};
                if (path.startsWith('/docs/getting-started') || path === '/donate' || path === '/work-with-us') {
                  return {...item, priority: 0.7};
                }
                return item;
              });
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      // Offline/local full-text search. No Algolia account or external
      // service needed, so it works on GitHub Pages out of the box.
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        indexPages: true,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
      },
    ],
  ],

  plugins: [
    // Emits /llms.txt and /llms-full.txt at build time (llmstxt.org convention).
    './plugins/llms-txt',
    // The home page's New in KashCal row: the newest blog posts.
    './plugins/latest-posts',
    [
      // Preserve the old site's URLs so existing Google results and inbound
      // links keep working after the domain moves to this site.
      '@docusaurus/plugin-client-redirects',
      {
        // The five /features/<slug> pages keep their original URLs and serve
        // real pages, so no redirect is needed for them. These cover the paths
        // that genuinely moved.
        redirects: [
          {from: '/privacy', to: '/docs/privacy/overview'},
          {from: '/video.html', to: '/video'},
          {
            from: '/features/my-calendar-can-do-this-can-yours',
            to: '/blog/kashcal-challenge',
          },
          // The docs landing now lives at /docs; keep the old deep link working.
          {from: '/docs/getting-started/what-is-kashcal', to: '/docs'},
          // The feed page was renamed from "Reluctant Motivation".
          {from: '/reluctant-motivation', to: '/unscheduled-thoughts'},
          // The feature is called "Smart event add" in the app now.
          {from: '/docs/events/quick-add', to: '/docs/events/smart-event-add'},
          // Get Help and Privacy & Security were generated category pages before
          // each pointed at its own doc, which had the same title.
          {from: '/docs/category/get-help', to: '/docs/help'},
          {from: '/docs/category/privacy--security', to: '/docs/privacy/overview'},
        ],
      },
    ],
  ],

  themeConfig: {
    image: 'img/social/home.png',
    metadata: [
      {
        name: 'description',
        content:
          'Free, open-source Android calendar for your iCloud, CalDAV, Google, and Outlook calendars, holidays, and birthdays. Private by default, no account needed.',
      },
      {property: 'og:site_name', content: 'KashCal'},
      {name: 'apple-mobile-web-app-title', content: 'KashCal'},
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'KashCal',
      logo: {
        alt: 'KashCal logo',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/features', label: 'Features', position: 'left'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/community', label: 'Community', position: 'left'},
        {to: '/work-with-us', label: 'Work with us', position: 'right'},
        {to: '/donate', label: 'Support our work', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      // One compact row of links, like the original site, rather than three
      // stacked columns. Keeps the page-bottom quiet.
      links: [
        {
          items: [
            {label: 'Docs', to: '/docs'},
            {label: 'Features', to: '/features'},
            {label: 'Blog', to: '/blog'},
            {label: 'Community', to: '/community'},
            {label: 'Privacy', to: '/docs/privacy/overview'},
            {label: 'Support our work', to: '/donate'},
            {label: 'Work with us', to: '/work-with-us'},
            {label: 'Get KashCal', to: '/docs/getting-started/install'},
            {label: 'Source', href: 'https://github.com/KashCal/KashCal'},
            {label: 'RSS', href: 'pathname:///blog/rss.xml'},
          ],
        },
      ],
      copyright: `Built with love in Austin by <a href="https://onekash.org">OneKash Labs</a>. Free and open source under Apache-2.0.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: darkCodeTheme,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
