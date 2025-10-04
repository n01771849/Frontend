import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#333", color: "#fff" }}>
      <Link href="/" style={{ marginRight: "15px", color: "#fff" }}>Home</Link>
      <Link href="/about" style={{ marginRight: "15px", color: "#fff" }}>About</Link>
      <Link href="/contact" style={{ color: "#fff" }}>Contact</Link>
    </nav>
  );
}
