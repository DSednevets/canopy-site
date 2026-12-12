// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// SITE_URL / BASE_PATH let the same code run on GitHub Pages (project path) and on the final domain.
const site = process.env.SITE_URL || 'https://dsednevets.github.io';
const base = process.env.BASE_PATH ?? '/canopy-site';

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
      customCss: ['./src/styles/docs.css'],
      components: { SocialIcons: './src/components/DocsNav.astro' },
      lastUpdated: false,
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
