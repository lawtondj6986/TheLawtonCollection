"use client";

// Last resort, if the whole site shell fails. No shared styles or fonts
// are available here, so everything it needs is inline.
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#F7F4EE", color: "#1C1917", fontFamily: "Georgia, serif", padding: "2rem", textAlign: "center" }}>
        <main style={{ maxWidth: "34rem" }}>
          <h1 style={{ color: "#0B1F33", fontSize: "2.2rem", fontWeight: 500, lineHeight: 1.15 }}>The site didn&rsquo;t load properly.</h1>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "1.15rem", lineHeight: 1.6 }}>
            It is a problem on our side. Try once more, or call Michelle Lawton at{" "}
            <a href="tel:+15089421180" style={{ color: "#0B1F33", fontWeight: 600 }}>
              508-942-1180
            </a>
            .
          </p>
          <button
            type="button"
            onClick={reset}
            style={{ marginTop: "1rem", minHeight: "3rem", padding: "0 1.75rem", background: "#0B1F33", color: "#F7F4EE", border: 0, fontSize: "1.05rem", fontWeight: 600, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
