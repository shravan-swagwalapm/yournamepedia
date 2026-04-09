# YourNamePedia

**Build your own personal Wikipedia in one evening.**

A ready-to-deploy template for creating an AI-maintained personal encyclopedia — inspired by [Andrej Karpathy's LLM Wiki pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) and [Farzapedia](https://x.com/karpathy/status/2040572272944324650).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fshravan-swagwalapm%2Fyournamepedia)

**Live example**: [shravanpedia-web.vercel.app](https://shravanpedia-web.vercel.app)

---

## What Is This?

A Wikipedia-style personal wiki that turns your scattered knowledge — notes, posts, transcripts, journals — into a searchable, interlinked encyclopedia about *you*.

**Your career isn't a resume. It's a knowledge graph. Build the graph.**

### Features

- **Wikipedia design** — serif typography, infoboxes, table of contents, backlinks
- **Wiki-links** — `[[article-name]]` links resolve automatically with three states: public (blue), private (grey), missing (red)
- **Backlinks engine** — every article shows which other articles link to it
- **Fuzzy search** — Cmd+K / Ctrl+K client-side search powered by Fuse.js
- **Static generation** — 0ms server response, deploys anywhere (Vercel, Netlify, GitHub Pages)
- **Obsidian-compatible** — write in Obsidian, deploy to the web
- **Visibility control** — articles with `visibility: private` stay hidden from the public site
- **Mobile responsive** — infoboxes stack, grids collapse, touch-friendly

### The Architecture (from Karpathy's LLM Wiki)

```
Raw Sources (immutable)       → your notes, posts, transcripts, diaries
    ↓ ingest (AI compiles)
The Wiki (AI-maintained)      → content/ folder: markdown articles with backlinks
    ↑ governed by
The Schema (your rules)       → article format, categories, conventions
```

**Human jobs**: curate sources, direct analysis, ask good questions.
**AI jobs**: summarize, cross-reference, file, maintain consistency.

---

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/shravan-swagwalapm/yournamepedia.git my-wiki
cd my-wiki
npm install
```

### 2. Replace the example articles

The `content/` folder has 3 starter articles:

```
content/
├── People/your-name.md        ← your root article
├── Projects/my-first-project.md
└── Learnings/a-lesson-learned.md
```

Edit these files. Replace the placeholder content with your own. Follow the frontmatter format:

```yaml
---
title: "Article Title"
category: People          # People | Projects | Learnings | Inspirations | Ideas | Interests | Places
created: 2026-04-09
updated: 2026-04-09
source: "what triggered this article"
tags: [tag1, tag2]
visibility: public        # public | private (private articles hidden from site)
featured: true            # optional — shows in the featured box on homepage
infobox:                  # optional — Wikipedia-style infobox
  Born: "1993"
  Location: "San Francisco"
---

> One-line summary (shows in article lists and search results)

## Context
Why this matters to you.

## Details
The substance.

## Related
- [[other-article]]       ← wiki-links auto-resolve to clickable links
```

### 3. Run locally

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000).

### 4. Deploy to Vercel

```bash
npx vercel
```

Or click the "Deploy with Vercel" button above.

---

## Adding Articles

Just create a new `.md` file in the right category folder:

```bash
# Add a new learning
touch content/Learnings/my-framework.md
```

Use `[[wiki-links]]` to connect articles. The build system automatically:
- Resolves links to the correct URL
- Generates backlinks (shows "Linked from" at the bottom of articles)
- Builds the search index
- Creates the table of contents from h2/h3 headings

### Categories

| Folder | What goes here |
|--------|---------------|
| `People/` | You, friends, collaborators, mentors |
| `Projects/` | Things you've built and why they matter |
| `Learnings/` | Principles, frameworks, hard-won lessons |
| `Inspirations/` | Books, people, ideas that shaped your thinking |
| `Ideas/` | Concepts, startup ideas, things to build |
| `Interests/` | Hobbies, domains, ongoing fascinations |
| `Places/` | Cities, venues, travel, cultural context |

### Adding a photo to an article

Drop an image in `public/images/` with the same name as the article slug:

```
public/images/your-name.jpeg  →  shows in the infobox for content/People/your-name.md
```

Supports `.jpeg`, `.jpg`, `.png`, `.webp`.

---

## Using with Obsidian

If you use Obsidian, you can write articles directly in your vault and sync them to the `content/` folder:

```bash
# Edit the sync script with your vault path
vim scripts/sync-content.sh

# Sync before deploying
bash scripts/sync-content.sh
```

Set the `SHRAVANPEDIA_PATH` environment variable to point to your vault's wiki folder.

---

## Using with AI (the LLM Wiki pattern)

The real power of this template is using an AI agent to maintain your wiki. Give your AI this prompt:

> Here is my personal wiki at `content/`. When I give you new material (notes, transcripts, posts), read it and:
> 1. Update existing articles where the new information belongs
> 2. Create new articles only for genuinely new concepts
> 3. Add `[[wiki-links]]` between related articles
> 4. Keep articles personal — this is MY wiki, not Wikipedia

This is Karpathy's insight: the AI handles the tedious bookkeeping (cross-references, consistency, backlinks) that causes humans to abandon wikis. You curate sources and ask questions. The AI maintains the knowledge graph.

---

## Customization

### Site name

Edit `app/layout.tsx` — change "Shravanpedia" to your wiki name.
Edit `components/Header.tsx` — change the logo text and subtitle.

### Colors

Edit `app/globals.css` — all colors are CSS variables at the top of the file.

### Categories

Edit `lib/categories.ts` — add, remove, or rename categories with custom colors and descriptions.

---

## Tech Stack

- **Next.js 16** — App Router, static export
- **Tailwind CSS v4** — utility styling
- **unified/remark/rehype** — markdown processing pipeline
- **gray-matter** — YAML frontmatter parsing
- **Fuse.js** — client-side fuzzy search
- **Vercel** — deployment (or any static host)

---

## Credits

- Architecture inspired by [Andrej Karpathy's LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)
- Design inspired by Wikipedia's timeless information architecture
- Built by [Shravan Tickoo](https://linkedin.com/in/shravantickoo) with Claude Code

---

## License

MIT — build your own, make it yours.
