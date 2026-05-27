export default async function BlogPost({ params }) {
  const { id } = await params;

  return (
    <main className="container">
      <article className="">
        <h1>Blog Post {id}</h1>
        <p>
          This is a generated demo post with id {id}. It shows how dynamic
          routes work and provides placeholder content for the layout.
        </p>
      </article>
    </main>
  );
}
