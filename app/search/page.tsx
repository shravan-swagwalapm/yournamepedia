import Link from "next/link";
import Header from "@/components/Header";
import { getAllArticles } from "@/lib/wiki";
import { getCategoryMeta } from "@/lib/categories";

export default async function SearchPage() {
  const articles = await getAllArticles();

  // Group by category
  const byCategory = new Map<string, typeof articles>();
  for (const a of articles) {
    const existing = byCategory.get(a.categorySlug) ?? [];
    existing.push(a);
    byCategory.set(a.categorySlug, existing);
  }

  return (
    <>
      <Header />
      <main id="main-content" className="wiki-content" style={{ paddingBottom: "40px" }}>
        <h1 className="wiki-article-title">All articles</h1>
        <p className="wiki-article-tagline">
          From Shravanpedia, the personal encyclopedia
        </p>
        <hr className="wiki-hr" style={{ marginTop: "8px" }} />

        <p style={{
          fontSize: "13px",
          color: "var(--text-light)",
          marginTop: "12px",
          marginBottom: "16px",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif"
        }}>
          {articles.length} articles across {byCategory.size} categories.
        </p>

        {Array.from(byCategory.entries()).map(([slug, catArticles]) => {
          const meta = getCategoryMeta(slug);
          const sorted = [...catArticles].sort((a, b) =>
            a.frontmatter.title.localeCompare(b.frontmatter.title)
          );
          return (
            <div key={slug} style={{ marginBottom: "24px" }}>
              <h2 style={{
                fontFamily: "'Linux Libertine', Georgia, serif",
                fontSize: "22px",
                fontWeight: 400,
                borderBottom: "1px solid var(--border-lighter)",
                paddingBottom: "4px",
                marginBottom: "8px",
              }}>
                <Link href={`/category/${slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                  {meta.name}
                </Link>
                {" "}
                <span style={{ fontSize: "13px", fontWeight: 400, color: "var(--text-faint)" }}>
                  ({sorted.length})
                </span>
              </h2>
              <ul className="wiki-article-list">
                {sorted.map((article) => (
                  <li key={article.slug}>
                    <Link href={`/${article.categorySlug}/${article.slug}`}>
                      {article.frontmatter.title}
                    </Link>
                    {article.summary && (
                      <span className="article-meta">
                        &ndash; {article.summary.length > 120 ? article.summary.slice(0, 117) + "..." : article.summary}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </main>
    </>
  );
}
