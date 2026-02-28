import Link from "next/link";

export default function AllPages() {
  const routes = [
    { path: "/", label: "Home (/)" },
    { path: "/home", label: "/home" },
    { path: "/discover", label: "/discover" },
    { path: "/feed", label: "/feed" },
    { path: "/cart", label: "/cart" },
    { path: "/login", label: "/login" },
    { path: "/product", label: "/product" },
    { path: "/profile", label: "/profile" },
    { path: "/seller-import", label: "/seller-import" },
    { path: "/seller-onboarding", label: "/seller-onboarding" },
    { path: "/signup", label: "/signup" },
    { path: "/store", label: "/store" },
    { path: "/swipe", label: "/swipe" },
    { path: "/themes", label: "/themes" },
    { path: "/welcome", label: "/welcome" },
    { path: "/warm/welcome", label: "/warm/welcome" },
    { path: "/trust/welcome", label: "/trust/welcome" },
    { path: "/messages", label: "/messages" },
  ];

  return (
    <main style={{ padding: 24, fontFamily: "Inter, Arial, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>All Pages</h1>
      <p style={{ marginBottom: 16 }}>Quick links to every route in this app:</p>
      <ul>
        {routes.map((r) => (
          <li key={r.path} style={{ marginBottom: 6 }}>
            <Link href={r.path} style={{ color: "#0366d6", textDecoration: "underline" }}>{r.label}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
