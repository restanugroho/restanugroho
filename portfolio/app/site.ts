export const origin =
  'https://' +
  (process.env.VERCEL_PROJECT_PRODUCTION_URL || 'resta-portfolio.vercel.app')
export const preview = process.env.VERCEL_ENV === 'preview'
