import { prerequisitesFeed } from '@/data/application-prerequisites'

// Published at build time so FFC Admin's /charity-prerequisites/ page can sync
// the same list (static export: this handler only runs during `next build`).
export const dynamic = 'force-static'

export async function GET() {
  return new Response(JSON.stringify(prerequisitesFeed(), null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })
}
