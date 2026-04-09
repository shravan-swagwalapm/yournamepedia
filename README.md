# YourNamePedia

**Build your own personal Wikipedia in one evening.**

A ready-to-deploy template for creating an AI-maintained personal encyclopedia — inspired by [Andrej Karpathy's LLM Wiki pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) and [Farzapedia](https://x.com/karpathy/status/2040572272944324650).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fshravan-swagwalapm%2Fyournamepedia)

**Live example**: [shravanpedia-web.vercel.app](https://shravanpedia-web.vercel.app)

---

## What Is This?

A Wikipedia-style personal wiki that turns your scattered knowledge — notes, posts, transcripts, journals — into a searchable, interlinked encyclopedia about *you*.

Andrej Karpathy [described the problem](https://x.com/karpathy/status/2039805659525644595): *"The LLM is rediscovering knowledge from scratch on every question. There's no accumulation."*

This template is the solution. Instead of asking AI the same questions repeatedly, you build a **persistent, compounding knowledge base** that grows richer over time.

**Your career isn't a resume. It's a knowledge graph. Build the graph.**

---

## Features

| Feature | What it does |
|---------|-------------|
| **Wikipedia design** | Serif typography, infoboxes, table of contents — the most trusted information design in history |
| **Wiki-links** | Write `[[article-name]]` and it auto-resolves: blue (public), grey (private), red (missing) |
| **Backlinks** | Every article shows "Linked from" — which other articles reference it |
| **Fuzzy search** | `Cmd+K` / `Ctrl+K` opens instant search powered by Fuse.js |
| **Static generation** | Pre-rendered HTML. Zero server cost. Deploys anywhere |
| **Obsidian-compatible** | Write in Obsidian, sync to `content/`, deploy |
| **Visibility control** | `visibility: private` hides articles from the public site while keeping them in your local wiki |
| **Mobile responsive** | Infoboxes stack, grids collapse, touch-friendly on all devices |
| **Article photos** | Drop an image in `public/images/` and it shows in the Wikipedia-style infobox |
| **Reading time** | Auto-calculated and shown in the article tab bar |

---

## The Architecture

Based on [Karpathy's LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) three-layer pattern:

```
Raw Sources (immutable)       → your notes, posts, transcripts, diaries
    ↓ ingest (AI compiles)
The Wiki (AI-maintained)      → content/ folder: markdown articles with backlinks
    ↑ governed by
The Schema (SCHEMA.md)        → article format, categories, conventions
```

**You**: curate sources, direct analysis, ask good questions.
**AI**: summarize, cross-reference, file, maintain consistency.

Read `SCHEMA.md` in this repo for the full specification.

---

## Quick Start (5 minutes to local, 10 minutes to deployed)

### Step 1: Clone and install

```bash
git clone https://github.com/shravan-swagwalapm/yournamepedia.git my-wiki
cd my-wiki
npm install
```

### Step 2: Explore the example articles

The template comes with **6 example articles** — one per category — each with inline instructions:

```
content/
├── People/
│   └── your-name.md               ← Your root article (start here)
├── Projects/
│   └── my-first-project.md        ← A project that shaped you
├── Learnings/
│   └── a-lesson-learned.md        ← A hard-won principle
├── Inspirations/
│   └── the-book-that-changed-everything.md  ← What rewired your thinking
├── Ideas/
│   └── a-future-project.md        ← Something you want to build
├── Interests/
│   └── building-a-community.md    ← An ongoing fascination
└── Places/                        ← Empty — add travel notes here
```

Each article has `## How to use this template` sections explaining what to write and why. **Read them, then replace the content with your own.**

### Step 3: Change the site name

Three files to edit:

| File | What to change |
|------|---------------|
| `app/layout.tsx` | Change `"Shravanpedia"` in the metadata title and description |
| `components/Header.tsx` | Change the logo text (`Shravanpedia`) and subtitle (`The personal encyclopedia`) |
| `components/SearchModal.tsx` | Change the placeholder text (`Search Shravanpedia...`) |

### Step 4: Run locally

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). You should see your wiki with the 6 example articles.

### Step 5: Deploy to Vercel

**Option A — One click:**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fshravan-swagwalapm%2Fyournamepedia)

**Option B — CLI:**

```bash
npm install -g vercel
vercel
```

**Option C — Push to GitHub:**

```bash
# Create your own repo
gh repo create my-wiki --public --source . --push

# Connect to Vercel via the dashboard: vercel.com/new → Import Git Repository
```

Your wiki is now live. Every `git push` triggers a rebuild.

---

## Writing Articles

### Article format

Every article is a markdown file with YAML frontmatter:

```yaml
---
title: "Article Title"                    # Required — displayed as the page heading
category: Learnings                       # Required — People | Projects | Learnings | Inspirations | Ideas | Interests | Places
created: 2026-04-09                       # Required — when you wrote it
updated: 2026-04-09                       # Required — when you last edited it
source: "what triggered this article"     # Optional — where the knowledge came from
tags: [product, design, lesson]           # Optional — shown in the categories box
visibility: public                        # Required — public (on site) or private (hidden)
featured: true                            # Optional — shows in the "Featured article" box on homepage
infobox:                                  # Optional — Wikipedia-style sidebar table
  Born: "1993, Mumbai"                    #   Each key-value pair becomes a row
  Occupation: "Product Manager"
  Company: "Acme Corp"
---

> One-line summary — shown in article lists, search results, and category pages.

## Context
Why this matters to you. Not Wikipedia-neutral — this is YOUR wiki.

## Details
The substance. Stories, observations, frameworks, quotes.

## Impact
How this influenced your thinking, building, or decisions.

## Related
- [[other-article]]
- [[another-article]]
```

### Wiki-links

Use `[[slug]]` to link between articles. The slug is the filename without `.md`:

```markdown
I learned this while building [[my-first-project]].
See also: [[a-lesson-learned|the lesson that came from it]].
```

The build system resolves these to:
- **Blue link** — article exists and is public
- **Grey text** — article exists but is private (won't leak content)
- **Red text** — article doesn't exist yet (like Wikipedia's red links)

### Adding photos

Drop an image in `public/images/` with the **same name as the article slug**:

```
content/People/your-name.md          ← the article
public/images/your-name.jpeg         ← the photo (shows in infobox)
```

Supported formats: `.jpeg`, `.jpg`, `.png`, `.webp`

### Categories

| Folder | What goes here | Examples |
|--------|---------------|----------|
| `People/` | You, friends, collaborators, mentors | Your bio, a mentor who shaped you |
| `Projects/` | Things you've built and why they matter | A startup, a side project, an open-source tool |
| `Learnings/` | Principles, frameworks, hard-won lessons | "Why I stopped chasing metrics", a management principle |
| `Inspirations/` | Books, people, talks that shaped you | The book that changed your career, a role model |
| `Ideas/` | Concepts, startup ideas, things to build | A product you want to create, a hypothesis |
| `Interests/` | Hobbies, domains, ongoing fascinations | Cooking, investing, a sport, a community |
| `Places/` | Cities, venues, travels, cultural context | A city that changed you, a conference |

To add or rename categories, edit `lib/categories.ts`.

---

## Using with AI (the Karpathy pattern)

The real power of this system is using an AI agent as your wiki maintainer. Here's how:

### Ingesting new content

Give your AI agent (Claude Code, ChatGPT, Cursor, etc.) this prompt:

```
I have a personal wiki in the content/ directory. The schema is in SCHEMA.md.

Here is new source material: [paste your notes, transcript, post, etc.]

Please:
1. Read the source material completely
2. Identify entities, concepts, lessons, and connections
3. For each one:
   - If an article already exists → UPDATE it with the new information
   - If no article exists → CREATE a new .md file following the format in SCHEMA.md
4. Add [[wiki-links]] between related articles in both directions
5. Set visibility: public for articles suitable for my public site
6. Set visibility: private for personal/sensitive content
7. Keep the voice personal — this is MY wiki, not Wikipedia

Each source should touch 3-15 articles (creating or updating).
```

### What makes good raw sources?

| Source | What the AI extracts |
|--------|---------------------|
| **LinkedIn posts** | Your beliefs, frameworks, recurring themes |
| **Meeting transcripts** | Decisions, lessons, people |
| **Diary entries** | Personal stories, emotional context, turning points |
| **Book highlights** | Ideas that resonated, why they mattered to you |
| **Project READMEs** | Technical decisions, architecture, lessons |
| **Podcast transcripts** | Your spoken philosophy, stories you tell repeatedly |
| **Slack/Discord messages** | Casual insights you'd otherwise lose |

### The compounding effect

This is Karpathy's core insight: traditional RAG rediscovers knowledge from scratch every time. A wiki **accumulates**. Each new source:
- Updates 2-5 existing articles with deeper context
- Creates new articles only for genuinely new concepts
- Densifies the backlink web, making future queries richer
- Reveals patterns you didn't consciously see

After 50 articles, asking your AI *"what do I believe about leadership?"* draws from a dozen interconnected articles instead of searching your raw notes from scratch.

---

## Using with Obsidian

If you use Obsidian as your writing environment:

1. Create a folder in your Obsidian vault (e.g., `MyWiki/`)
2. Write articles there using the same format (Obsidian natively supports `[[wiki-links]]`)
3. Sync to the `content/` folder before deploying:

```bash
# Set your vault path
export SHRAVANPEDIA_PATH="$HOME/Documents/ObsidianVault/MyWiki"

# Run the sync script
bash scripts/sync-content.sh
# Output: "Synced 23 articles from /path/to/vault to content/"

# Deploy
git add content/ && git commit -m "sync wiki" && git push
```

The sync script copies all `.md` files from your vault's category folders into `content/`.

---

## Customization Reference

### Colors

All colors are CSS custom properties in `app/globals.css`:

```css
:root {
  --bg: #ffffff;           /* Page background */
  --text: #202122;         /* Body text */
  --link: #0645ad;         /* Link color */
  --border: #a2a9b1;       /* Borders */
  --infobox-header: #cedff2;  /* Infobox header background */
  /* ... see globals.css for all variables */
}
```

### Category colors

Each category has a color and background in `lib/categories.ts`:

```typescript
learnings: {
  name: "Learnings",
  color: "#b45309",      // Text/accent color
  bgColor: "#fffbeb",    // Light background
  description: "Principles, frameworks, and hard-won lessons",
},
```

### Adding new categories

1. Create the folder in `content/` (e.g., `content/Research/`)
2. Add the category to `lib/categories.ts`
3. Add the folder name to `scripts/sync-content.sh` (if using Obsidian sync)

---

## Project Structure

```
yournamepedia/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout — site metadata, fonts, search shell
│   ├── page.tsx                  # Homepage — portal grid, featured article, recent updates
│   ├── not-found.tsx             # 404 page
│   ├── [category]/[slug]/        # Article pages — infobox, ToC, body, backlinks
│   │   └── page.tsx
│   ├── category/[name]/          # Category listing pages
│   │   └── page.tsx
│   ├── search/                   # All articles index page
│   │   └── page.tsx
│   └── random/                   # Random article redirect
│       └── page.tsx
├── components/                   # React components
│   ├── Header.tsx                # Wikipedia-style header with logo and search
│   ├── ClientShell.tsx           # Client wrapper — keyboard shortcuts, search modal
│   └── SearchModal.tsx           # Cmd+K fuzzy search overlay
├── lib/                          # Core logic
│   ├── wiki.ts                   # Article loading, backlinks, search index generation
│   ├── markdown.ts               # Markdown → HTML pipeline with wiki-link resolution
│   ├── categories.ts             # Category metadata (names, colors, descriptions)
│   └── types.ts                  # TypeScript interfaces
├── content/                      # YOUR ARTICLES GO HERE
│   ├── People/
│   ├── Projects/
│   ├── Learnings/
│   ├── Inspirations/
│   ├── Ideas/
│   ├── Interests/
│   └── Places/
├── public/
│   └── images/                   # Article photos (matched by slug)
├── scripts/
│   └── sync-content.sh           # Obsidian vault → content/ sync
├── SCHEMA.md                     # Wiki rules for you and your AI agent
├── next.config.ts                # Static export configuration
└── package.json
```

### How the build works

1. **`lib/wiki.ts`** walks the `content/` directory and reads all `.md` files
2. **`gray-matter`** parses YAML frontmatter from each file
3. Articles with `visibility: public` are rendered; private articles are tracked for wiki-link resolution
4. **`lib/markdown.ts`** converts markdown to HTML using unified/remark/rehype, resolving `[[wiki-links]]` against the slug map
5. **Backlinks** are computed by scanning all articles for `[[references]]` and building a reverse index
6. **`next build`** statically generates every page as HTML — no server required at runtime

---

## Tech Stack

| Tool | Role |
|------|------|
| [Next.js 16](https://nextjs.org) | App Router, static export (`output: "export"`) |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility styling |
| [unified](https://unifiedjs.com) + remark + rehype | Markdown → HTML processing pipeline |
| [gray-matter](https://github.com/jonschlinkert/gray-matter) | YAML frontmatter parsing |
| [Fuse.js](https://www.fusejs.io) | Client-side fuzzy search |
| [Vercel](https://vercel.com) | Deployment (or any static host: Netlify, GitHub Pages, Cloudflare Pages) |

---

## FAQ

**Q: Do I need to know React/Next.js to use this?**
No. You only edit markdown files in `content/`. The code handles everything else. You only touch the code if you want to customize the design.

**Q: Can I use this without AI?**
Yes. Just write markdown files by hand. The AI ingest pattern is optional — it just makes the wiki grow faster.

**Q: How many articles should I start with?**
Three. One about you, one about a project, one about a lesson. You can always add more.

**Q: Can I make the whole wiki private?**
Set `visibility: private` on all articles. Or don't deploy it — just run `npm run dev` locally.

**Q: Can I deploy somewhere other than Vercel?**
Yes. `npm run build` generates static HTML in `out/`. Deploy that folder anywhere — Netlify, GitHub Pages, Cloudflare Pages, or even a simple HTTP server.

**Q: How do I delete the example articles?**
Delete the `.md` files in `content/` and replace them with your own. The build adapts automatically.

---

## Credits

- Architecture: [Andrej Karpathy's LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) ([tweet](https://x.com/karpathy/status/2039805659525644595))
- Inspiration: [Farzapedia](https://x.com/karpathy/status/2040572272944324650) — personal Wikipedia from 2,500 diary entries
- Design: Wikipedia's timeless information architecture
- Built by [Shravan Tickoo](https://linkedin.com/in/shravantickoo) with [Claude Code](https://claude.ai/claude-code)

---

## License

MIT — build your own, make it yours.
