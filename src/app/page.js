import Card from "../../Components/Card";
import Footer from "../../Components/Footer";

export default function Home() {
  const topics = [
    {
      title: "HTML",
      desc: "Structure content with semantic markup and accessible elements.",
    },
    {
      title: "CSS",
      desc: "Style every section with responsive layouts, variables, and gradients.",
    },
    {
      title: "JavaScript",
      desc: "Add interactivity, data fetching, and client-side behavior.",
    },
  ];

  const features = [
    { title: "API Routes", desc: "Serverless endpoints with Next.js" },
    {
      title: "Nested Layouts",
      desc: "Compose layouts for independent app sections",
    },
    {
      title: "SSR / CSR",
      desc: "Render where it makes sense for performance.",
    },
  ];

  return (
    <>
      <main className="container">
        <section className="hero card">
          <h1>Welcome to My Next.js App</h1>
          <p>
            A small demo app that illustrates HTML, CSS, and JavaScript topics
            in separate boxed cards, plus actual Next.js features.
          </p>
        </section>

        <section style={{ marginTop: 24 }}>
          <h2 className="heading">Core Topics</h2>
          <div className="card-grid">
            {topics.map((topic) => (
              <Card key={topic.title} title={topic.title} desc={topic.desc} />
            ))}
          </div>
        </section>

        <section style={{ marginTop: 24 }}>
          <h2 className="heading">Next.js Features</h2>
          <div className="card-grid">
            {features.map((f) => (
              <Card key={f.title} title={f.title} desc={f.desc} />
            ))}
          </div>
        </section>

        <section style={{ marginTop: 26 }}>
          <h2 className="heading">Latest Posts</h2>
          <div className="card-grid">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card
                key={i}
                title={`Post #${i + 1} — Exploring Next.js`}
                desc={`Short excerpt showing a generated summary for this demo post.`}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
