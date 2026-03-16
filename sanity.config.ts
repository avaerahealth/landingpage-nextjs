'use client'

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schema } from './radienttemplate/radiant-ts/src/sanity/schema'

const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-07-10'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder'

export default defineConfig({
  name: 'Radiant',
  basePath: '/studio',
  projectId,
  dataset,
  schema,
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
})
