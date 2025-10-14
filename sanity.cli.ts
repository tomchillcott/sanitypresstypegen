/**
 * This configuration file lets you run `$ sanity [command]` in this folder
 * Go to https://www.sanity.io/docs/cli to learn more.
 **/
import { defineCliConfig } from 'sanity/cli'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  vite: {
    define: {
      __DEV__: process.env.NODE_ENV !== 'production',
    },
  },
  deployment: {
    appId: 'ctfe7d02kwnelr09awcapdpe', // Provided by Sanity for Vercel auto-updates
    autoUpdates: true,
  },
})
