
import persistentMouthUlcers from './blog/persistent-mouth-ulcers.ts'
import oralCancerSurgery from './blog/oral-cancer-surgery.ts'
import headAndNeckCancer from './blog/head-and-neck-cancer.ts'
/**
 * Structure of an individual blog article.
 */
export type BlogPost = {
  slug: string
  title: string
  date: string
  summary?: string
  body: string
  image?: string
  draft?: boolean
}

/**
 * All blog articles are maintained in separate files.
 */
export const posts: BlogPost[] = [
  persistentMouthUlcers,
  oralCancerSurgery,
  headAndNeckCancer,
]

/**
 * Published articles, sorted newest first.
 */
export const publishedPosts = posts
  .filter((post) => !post.draft)
  .sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

/**
 * Find an article using its slug.
 */
export const findPost = (slug: string) =>
  publishedPosts.find((post) => post.slug === slug)

/**
 * Generate an article URL.
 */
export const postPath = (slug: string) => `/blog/${slug}`

/**
 * Format a publication date for display.
 */
export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Estimate reading time at 200 words per minute.
 */
export function readingMinutes(body: string) {
  const words = body.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}
