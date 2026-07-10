import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: '5acapan0', // sama kayak yang di sanity.config.js
  dataset: 'production',
  useCdn: true,
  apiVersion: '2026-01-01',
})