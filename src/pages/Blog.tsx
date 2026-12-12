
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { doctor } from "@/data/doctor"
import {
  publishedPosts,
  postPath,
  formatPostDate,
  readingMinutes,
} from "@/data/blog"
import { useEntrance } from "@/hooks/useEntrance"
import { RevealText } from "@/components/RevealText"
import { ArrowRight } from "lucide-react"

export default function Blog() {
  const { ref, controls } = useEntrance()

  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden border-b border-border bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            className="max-w-3xl"
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Health Insights & Updates
            </p>

            <RevealText
              as="h1"
              className="mb-6 font-display text-4xl font-semibold leading-tight text-foreground md:text-6xl"
            >
              Blogs & Articles
            </RevealText>

            <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              Explore informative articles, expert insights and useful
              healthcare information from {doctor.name}.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        {publishedPosts.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
            <h2 className="mb-3 font-display text-2xl font-semibold text-foreground">
              Articles Coming Soon
            </h2>
            <p className="text-muted-foreground">
              New healthcare articles and updates will be published here.
              Please check back soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {publishedPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold tracking-wide text-primary">
                      Medical Article
                    </span>

                    <span className="text-xs text-muted-foreground">
                      {readingMinutes(post.body)} min read
                    </span>
                  </div>

                  <p className="mb-4 text-sm text-muted-foreground">
                    {formatPostDate(post.date)}
                  </p>

                  <h2 className="mb-4 font-display text-xl font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary md:text-2xl">
                    {post.title}
                  </h2>

                  <p className="mb-8 flex-1 text-sm leading-7 text-muted-foreground">
                    {post.summary}
                  </p>

                  <Link
                    to={postPath(post)}
                    className="inline-flex items-center gap-2 border-t border-border pt-5 text-sm font-semibold text-primary transition-all duration-300 hover:gap-3"
                  >
                    Read More
                    <ArrowRight size={17} />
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
