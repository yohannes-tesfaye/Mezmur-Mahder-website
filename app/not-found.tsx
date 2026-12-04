import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          minHeight: "100svh",
          alignItems: "center",
          justifyContent: "center",
          margin: 0,
          background: "#141210",
          color: "#f7f4ee",
        }}
      >
        <main style={{ maxWidth: 480, padding: 24 }}>
          <p style={{ color: "#d99a3a", letterSpacing: "0.18em", fontSize: 12 }}>404</p>
          <h1 style={{ fontSize: 32, margin: "8px 0" }}>Page not found</h1>
          <p style={{ color: "#b8b0a4" }}>
            The page you are looking for does not exist or has moved.
          </p>
          <Link href="/en" style={{ color: "#d99a3a", display: "inline-block", marginTop: 16 }}>
            Go to homepage
          </Link>
        </main>
      </body>
    </html>
  );
}
