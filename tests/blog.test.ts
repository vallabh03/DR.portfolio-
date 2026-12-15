
/**
 * Tests for the blog: the article text reader and the rules every article must follow.
 * Run with: npm test
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'

import { parseInline, parseMarkdown } from '../src/lib/markdown.ts'

import {
  formatPostDate,
  posts,
  publishedPosts,
  readingMinutes,
} from '../src/data/blog.ts'

import {
  pageMeta,
  structuredData,
} from '../src/data/seo.ts'

test('headings, paragraphs, lists and quotes are recognised', () => {
  const blocks = parseMarkdown(
    '## Title\n\nFirst line\nsame paragraph.\n\n- one\n- two\n\n1. first\n2. second\n\n> Quoted\n\n### Sub',
  )

  assert.deepEqual(
    blocks.map((b) =>
      b.type +
      (b.type === 'heading'
        ? b.level
        : b.type === 'list'
          ? b.ordered ? 'ol' : 'ul'
          : ''),
    ),
    ['heading2', 'paragraph', 'listul', 'listol', 'quote', 'heading3'],
  )

  assert.deepEqual(blocks[1], {
    type: 'paragraph',
    children: [{ type: 'text', text: 'First line same paragraph.' }],
  })
})

test('bold, italic and links are read inside text', () => {
  assert.deepEqual(
    parseInline('a **b** *c* [d](https://e.org)'),
    [
      { type: 'text', text: 'a ' },
      { type: 'strong', children: [{ type: 'text', text: 'b' }] },
      { type: 'text', text: ' ' },
      { type: 'em', children: [{ type: 'text', text: 'c' }] },
      { type: 'text', text: ' ' },
      {
        type: 'link',
        href: 'https://e.org',
        children: [{ type: 'text', text: 'd' }],
      },
    ],
  )
})

test('unsafe links are shown as plain text, never as links', () => {
  const unsafeLinks = [
    '[x](javascript:alert(1))',
    '[x](data:text/html,hi)',
    '[x](vbscript:y)',
  ]

  for (const bad of unsafeLinks) {
    const parts = parseInline(bad)

    assert.ok(parts.every((p) => p.type === 'text'), bad)

    assert.equal(
      parts.map((p) => (p.type === 'text' ? p.text : '')).join(''),
      bad,
    )
  }

  assert.equal(parseInline('[x](/contact)')[0].type, 'link')
})

test('dates and reading time', () => {
  assert.equal(formatPostDate('2026-10-14'), '14 October 2026')

  assert.equal(readingMinutes('word'), 1)

  assert.equal(readingMinutes('word '.repeat(1000)), 5)
})

test('every article has a unique slug and a valid publication date', () => {
  const slugs = posts.map((p) => p.slug)

  assert.equal(
    new Set(slugs).size,
    slugs.length,
    'article slugs must be unique',
  )

  for (const p of posts) {
    assert.match(
      p.slug,
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      `${p.slug}: lower-case words joined by hyphens`,
    )

    assert.match(
      p.date,
      /^\d{4}-\d{2}-\d{2}$/,
      `${p.slug}: date must use YYYY-MM-DD`,
    )

    const parsedDate = new Date(`${p.date}T00:00:00Z`)

    assert.ok(
      !Number.isNaN(parsedDate.getTime()),
      `${p.slug}: date must be valid`,
    )

    assert.equal(
      parsedDate.toISOString().slice(0, 10),
      p.date,
      `${p.slug}: date must be a real calendar date`,
    )

    assert.ok(
      typeof p.title === 'string' && p.title.trim().length > 0,
      `${p.slug}: title must not be empty`,
    )

    // Summary is optional. If supplied, it must be a string.
    assert.ok(
      p.summary === undefined || typeof p.summary === 'string',
      `${p.slug}: summary must be a string when provided`,
    )

    assert.ok(
      typeof p.body === 'string' && p.body.trim().length > 0,
      `${p.slug}: article body must not be empty`,
    )
  }
})

test('original article content can have any title, summary or body length', () => {
  for (const p of posts) {
    assert.equal(typeof p.title, 'string')
    assert.ok(p.summary === undefined || typeof p.summary === 'string')
    assert.equal(typeof p.body, 'string')
  }
})

test('every published article has its own SEO page', () => {
  for (const p of publishedPosts) {
    const path = `/blog/${p.slug}`
    const meta = pageMeta(path)

    assert.equal(
      meta.path,
      path,
      `${p.slug} must have its own page`,
    )

    assert.equal(
      meta.schemaType,
      'BlogPosting',
      `${p.slug} must use BlogPosting schema`,
    )

    assert.equal(
      meta.headline,
      p.title,
      `${p.slug} must preserve the complete original article title`,
    )

    assert.equal(
      meta.published,
      p.date,
      `${p.slug} must preserve its publication date`,
    )

    assert.ok(
      typeof meta.description === 'string' && meta.description.length > 0,
      `${p.slug} must have an SEO description`,
    )
  }
})

test('blog index has its own SEO page', () => {
  assert.equal(pageMeta('/blog').path, '/blog')

  assert.equal(
    pageMeta('/blog').schemaType,
    'CollectionPage',
  )
})

test('blog structured data preserves the original article headline', () => {
  for (const p of publishedPosts) {
    const meta = pageMeta(`/blog/${p.slug}`)
    const schema = structuredData(meta)

    assert.ok(schema, `${p.slug}: structured data must exist`)

    const graph = schema['@graph'] as Array<Record<string, unknown>>

    const articleSchema = graph.find(
      (item) => item['@type'] === 'BlogPosting',
    )

    assert.ok(articleSchema, `${p.slug}: BlogPosting schema must exist`)

    assert.equal(
      articleSchema.headline,
      p.title,
      `${p.slug}: structured data must use the complete original title`,
    )

    assert.equal(
      articleSchema.datePublished,
      p.date,
      `${p.slug}: structured data must use the original publication date`,
    )
  }
})
