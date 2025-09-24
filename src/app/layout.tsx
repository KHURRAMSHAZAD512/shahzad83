import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Future Tech Innovations",
  description: "Exploring the next era of technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          background: "#f4f6f9",
        }}
      >
        {/* Navbar */}
        <header
          style={{
            background: "linear-gradient(90deg, #0f2027, #2c5364)",
            padding: "20px",
            color: "white",
            position: "sticky",
            top: 0,
            zIndex: 50,
          }}
        >
          <nav
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "30px",
              fontSize: "18px",
            }}
          >
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        {/* Page Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer
          style={{
            background: "#1e272e",
            color: "white",
            textAlign: "center",
            padding: "20px",
            marginTop: "50px",
          }}
        >
          🚀 Future Tech Innovations © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
