
import { motion } from 'motion/react'
import { Link } from 'react-router'
import { doctor } from '../data/doctor'
import {
  publishedPosts,
  postPath,
  formatPostDate,
  readingMinutes,
} from '../data/blog'
import { useEntrance } from '../lib/motion'
import RevealText from '../components/RevealText'
import { ArrowRight } from '../components/Button'

/** Blog listing page with article image cards. */
export default function Blog() {
  const entrance = useEntrance()

  return (
    <main className="pb-20 md:pb-28">
      {/* Blog Header */}
      <section className="container-page pt-12 md:pt-20">
        <motion.div {...entrance(0)} className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Health Insights & Updates
          </p>

          <RevealText
            as="h1"
            lines={['Blogs & Articles']}
            className="font-serif text-[clamp(2.5rem,2rem+3vw,4.5rem)] leading-[1.08] tracking-[-0.02em]"
            immediate
          />

          <p className="mt-6 max-w-2xl text-base leading-8 text-muted md:text-lg">
            Explore informative articles, expert insights and useful healthcare
            information from {doctor.name}.
          </p>
        </motion.div>
      </section>

      {/* Blog Articles */}
      <section className="container-page mt-12 md:mt-16">
        {publishedPosts.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface px-6 py-16 text-center">
            <h2 className="font-serif text-2xl">
              Articles Coming Soon
            </h2>

            <p className="mx-auto mt-3 max-w-lg leading-7 text-muted">
              New healthcare articles and updates will be published here.
              Please check back soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {publishedPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.08, 0.24),
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Blog Image */}
                {post.image && (
                  <Link
                    to={postPath(post.slug)}
                    aria-label={`Read ${post.title}`}
                    className="mx-4 mt-4 block aspect-video overflow-hidden rounded-xl border border-line bg-surface"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                )}

                {/* Blog Card Content */}
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
                      Medical Article
                    </span>

                    <span className="text-xs text-muted">
                      {readingMinutes(post.body)} min read
                    </span>
                  </div>

                  <p className="mb-3 text-sm text-muted">
                    <time dateTime={post.date}>
                      {formatPostDate(post.date)}
                    </time>
                  </p>

                  <h2 className="font-serif text-xl leading-snug tracking-[-0.01em] transition-colors duration-300 group-hover:text-accent md:text-2xl">
                    <Link to={postPath(post.slug)}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                    {post.summary}
                  </p>

                  {/* Read More */}
                  <Link
                    to={postPath(post.slug)}
                    className="mt-7 inline-flex min-h-11 items-center gap-2 border-t border-line pt-5 text-sm font-semibold text-accent transition-all duration-300 hover:gap-3 hover:text-accent-hover"
                  >
                    Read More
                    <ArrowRight />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
