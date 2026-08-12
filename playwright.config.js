import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: 'html',

  use: {
    headless: false, // show the browser
    launchOptions: {
      slowMo: 500,   // slow down actions by 500ms
    },
  },
});
