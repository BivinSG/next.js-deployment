import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="site-nav">
      <span className="brand">My Next.js App</span>
      <Link className="nav-link" href="/">
        Home
      </Link>
      <Link className="nav-link" href="/about">
        About
      </Link>
      <Link className="nav-link" href="/contact">
        Contact
      </Link>
      <Link className="nav-link" href="/users">
        Users (client)
      </Link>
      <Link className="nav-link" href="/users-server">
        Users (server)
      </Link>
      <Link className="nav-link" href="/crud">
        CRUD
      </Link>
      <Link className="nav-link" href="/blog">
        Blog
      </Link>
    </nav>
  );
}
