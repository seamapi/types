import * as z from 'zod/v3'

export const ui_locale = z.enum([
  'en-US',
  'pt-PT',
  'fr-FR',
  'it-IT',
  'es-ES',
  'de-DE',
  'nl-NL',
  'el-GR',
  'pl-PL',
  'ru-RU',
])
