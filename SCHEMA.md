# YourNamePedia — Schema

> This file tells you (and any AI agent) how to read, write, and maintain your wiki.
> Read this FIRST before writing articles.

## What This Is

A personal knowledge wiki — optimized for both human reading and AI agent crawlability.
Not a diary. Not a project tracker. A **persistent, compounding knowledge base** about you, your world, and what matters to you.

Inspired by [Andrej Karpathy's LLM Wiki pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

## Three-Layer Architecture

```
Raw Sources (immutable)          → diary entries, notes, screenshots, posts, transcripts
    ↓ ingest
The Wiki (AI-maintained)         → content/ folder: articles, backlinks, cross-references
    ↑ governed by
The Schema (this file)           → structure, conventions, workflows
```

**Your jobs**: curate sources, direct analysis, ask good questions.
**AI's jobs**: summarize, cross-reference, file, maintain consistency.

## Directory Structure

```
content/
├── People/            ← you, friends, collaborators, mentors
├── Projects/          ← things you've built and why they matter
├── Learnings/         ← principles, frameworks, hard-won lessons
├── Inspirations/      ← books, people, talks, design that shaped you
├── Ideas/             ← startup ideas, concepts, things to build
├── Interests/         ← hobbies, domains, ongoing fascinations
└── Places/            ← cities, venues, travels, cultural context
```

## Article Format

Every article is a markdown file with this structure:

```markdown
---
title: "Article Title"
category: People | Projects | Inspirations | Ideas | Learnings | Places | Interests
created: YYYY-MM-DD
updated: YYYY-MM-DD
source: "what triggered this article"
tags: [tag1, tag2]
visibility: public | private
featured: true                          # optional — shows on homepage
infobox:                                # optional — Wikipedia sidebar table
  Key: "Value"
  Another Key: "Another value"
---

> One-line summary. Shows in article lists, search results, and category pages.

## Context
Why this matters to you. Personal connection. Not Wikipedia-neutral — this is YOUR wiki.

## Details
The substance. Facts, stories, observations, quotes.

## Impact
How this has influenced your thinking, building, or decisions.

## Related
- [[other-article-slug]]
- [[another-article]]
```

## Rules for Articles

1. **Personal voice**: This is YOUR wiki. Write from your perspective.
2. **Backlinks are mandatory**: Every article MUST link to at least 2 related articles using `[[wiki-links]]`.
3. **One concept per article**: If an article covers two distinct things, split it.
4. **Update > Create**: Before creating a new article, check if an existing one should be updated.
5. **No orphans**: Every article should be linked from at least one other article.
6. **Filenames**: Use kebab-case. `design-philosophy.md`, not `Design Philosophy.md`.

## Wiki-Links

Use `[[slug]]` to link between articles. The build system resolves them:

- `[[my-first-project]]` → blue link to the article (if it exists and is public)
- `[[private-article]]` → grey text (if it exists but is private)
- `[[nonexistent]]` → red text (if the article doesn't exist)

You can also use display text: `[[my-first-project|the project that started it all]]`

## Visibility

- `visibility: public` — article appears on the website
- `visibility: private` — article is hidden from the site but wiki-links to it show as grey text
- If `visibility` is omitted, the article defaults to **private**

This means you can have a rich, detailed wiki locally (in Obsidian) while only exposing selected articles on the public site.

## Operations

### Ingest (adding new sources)

When you have new material (diary entries, notes, posts, transcripts):

1. Read the source material completely
2. Identify entities, concepts, and connections
3. For each entity/concept:
   - If an article exists → **update it** with new information
   - If no article exists → **create one** following the template
4. Update wiki-links in all affected articles (both directions)
5. Each source should touch 3-15 articles

### Query (answering questions)

When you ask a question that needs personal context:

1. Start by scanning the article titles in `content/`
2. Read the most relevant articles, following `[[backlinks]]`
3. Synthesize an answer drawing from multiple articles
4. If the answer produces valuable new insight → write it back

### AI Prompt for Ingesting Content

Give this to your AI agent (Claude, ChatGPT, etc.):

```
Here is my personal wiki at content/. The schema is in SCHEMA.md.

I'm giving you new source material: [paste or describe your source].

Please:
1. Read the source material completely
2. For each concept/entity/lesson:
   - If an article exists in content/ → UPDATE it with the new info
   - If no article exists → CREATE a new one following the template in SCHEMA.md
3. Add [[wiki-links]] between related articles (both directions)
4. Set visibility: public for articles I'd want on my public site
5. Set visibility: private for personal/sensitive content
6. Keep the voice personal — this is MY wiki, not Wikipedia
```

## Growing the Wiki

The most powerful thing about this system: **it compounds**.

As you add diary entries, meeting notes, transcripts, or conversation snippets:
- The AI reads the new material
- Updates 2-5 existing articles where that context belongs
- Creates new articles only for genuinely new entities/concepts
- The web of backlinks grows denser, making future queries richer

The goal is not 1,000 articles. The goal is **100 deeply connected, richly contextual articles** that capture how you think and what you've learned.
