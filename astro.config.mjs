// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Served from the root of the custom domain. SITE_URL / BASE_PATH can override this for a preview deploy.
const site = process.env.SITE_URL || 'https://canopy-trees.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Canopy Docs',
      description: 'User guide for Canopy — work item trees for Jira Cloud.',
      logo: { src: './src/assets/logo.svg', alt: '' },
      favicon: '/logo.svg',
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: `${site}${base}og.png` } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Canopy: work item trees for Jira' } },
      ],
      customCss: ['./src/styles/docs.css'],
      components: { SocialIcons: './src/components/DocsNav.astro' },
      lastUpdated: false,
      disable404Route: true, // src/pages/404.astro is ours
      pagination: true,
      sidebar: [
        { label: 'Start here', items: ['docs', 'docs/screen'] },
        {
          label: 'Build trees',
          items: ['docs/automation-rules', 'docs/deep-trees', 'docs/working-with-rows', 'docs/import-export'],
        },
        { label: 'Columns', items: ['docs/columns', 'docs/formulas'] },
        {
          label: 'Work with Jira',
          items: ['docs/changing-jira', 'docs/views-and-filters', 'docs/sharing', 'docs/dashboards-and-confluence'],
        },
        { label: 'Administration', items: ['docs/admin', 'docs/limits', 'docs/troubleshooting'] },
      ],
    }),
  ],
});
