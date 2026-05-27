import Link from "next/link";
import Footer from "../../../Components/Footer";

const posts = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  title: `Getting started with Next.js - Part ${i + 1}`,
  excerpt: `A short generated excerpt for post ${i + 1}. Learn about layouts, data fetching and routing.`,
}));

export default function BlogIndex() {
  return (
    <main className="container">
      <h1 className="heading">Blog</h1>

      <div className="blog-grid">
        {posts.map((p) => (
          <article className="blog-card" key={p.id}>
            <h2>{p.title}</h2>
            <p>{p.excerpt}</p>
            <Link className="btn" href={`/blog/${p.id}`}>
              Read
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
