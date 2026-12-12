
import { motion } from 'motion/react'
import { Link } from 'react-router'
import { doctor } from '../data/doctor'
import { formatPostDate, postPath, publishedPosts, readingMinutes } from '../data/blog'
import { useEntrance } from '../lib/motion'
import RevealText from '../components/RevealText'
import { ArrowRight } from '../components/Button'

export default function Blog() {
  const entrance = useEntrance()

  return (
    <>
      <section
        aria-labelledby="blog-title"
        className="container-page pb-12 pt-10 md:pb-16 md:pt-16 lg:pt-20"
      >
        <motion.p
          className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent"
          {...entrance(0)}
        >
          <span aria-hidden className="h-px w-10 bg-accent" />
          Blogs & Insights
        </motion.p>

        <RevealText
          as="h1"
          id="blog-title"
          lines={['Articles and notes']}
          className="mt-6 font-serif text-[clamp(2.5rem,1.7rem+3vw,4.5rem)] leading-[1.02] tracking-[-0.025em]"
          delay={0.1}
          immediate
        />

        <motion.p
          className="measure mt-6 text-[1.0625rem] leading-[1.8] text-fg/75"
          {...entrance(0.35)}
        >
          Writing by {doctor.name} on head and neck cancer care,
          treatment options and important health information for patients and families.
        </motion.p>
      </section>

      <section
        aria-label="Articles"
        className="container-page pb-20 md:pb-28"
      >
        {publishedPosts.length === 0 ? (
          <motion.div
            className="rounded-3xl border border-line bg-surface px-6 py-12 text-center"
            {...entrance(0.45)}
          >
            <p className="font-serif text-2xl">No articles yet</p>
            <p className="mt-3 text-muted">
              New articles will appear here.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {publishedPosts.map((p, index) => (
              <motion.article
                key={p.slug}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                {...entrance(0.15 + index * 0.1)}
              >
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                      Medical Article
                    </span>
                    <span className="text-xs text-muted">
                      {readingMinutes(p.body)} min read
                    </span>
                  </div>

                  <p className="text-xs text-muted">
                    <time dateTime={p.date}>
                      {formatPostDate(p.date)}
                    </time>
                  </p>

                  <h2 className="mt-4 font-serif text-xl leading-snug tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                    {p.title}
                  </h2>

                  <p className="mt-4 flex-1 text-sm leading-7 text-fg/75">
                    {p.summary}
                  </p>

                  <div className="mt-7 border-t border-line pt-5">
                    <Link
                      to={postPath(p)}
                      aria-label={`Read more: ${p.title}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent transition-all duration-300 hover:gap-3 hover:text-accent-hover"
                    >
                      <span className="link-underline">Read More</span>
                      <ArrowRight />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
