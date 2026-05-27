export default function SideBar() {
  return (
    <>
      <nav
        style={{ backgroundColor: "black", color: "white", padding: "10px" }}
      >
        <Link href="/" style={{ color: "white", marginRight: "10px" }}>
          Go To Home
        </Link>
        <Link href="/about" style={{ color: "white", marginRight: "10px" }}>
          Go to About
        </Link>
        <Link href="/contact" style={{ color: "white", marginRight: "10px" }}>
          Go to Contact
        </Link>
        <Link href="/dashboard" style={{ color: "white", marginRight: "10px" }}>
          Dashboard
        </Link>
      </nav>
    </>
  );
}
