import { defineConfig } from 'astro/config';

// The address Google is told about. On Vercel this is the project's own domain, picked up by itself;
// anywhere else, set SITE_URL when building.
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env;
const site = SITE_URL ?? (VERCEL_PROJECT_PRODUCTION_URL ? `https://${VERCEL_PROJECT_PRODUCTION_URL}` : 'https://neumosoftcom.vercel.app');

export default defineConfig({
  site,
  build: { inlineStylesheets: 'always' }, // one page, so its styles travel with it
  devToolbar: { enabled: false },
});
