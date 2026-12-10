import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: 'o6m55439',
  dataset: 'production',
  apiVersion: '2023-08-24',
  // The site is built statically, so read from the live API, not the CDN.
  useCdn: false,
})
