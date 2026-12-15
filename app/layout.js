import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL, buildPersonJsonLd } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  title: "Muhammad Hamza Khan — Full-Stack Developer (Frontend-Focused)",
  description:
    "Portfolio of Muhammad Hamza Khan, a full-stack developer (frontend-focused) working with React.js, Next.js and WordPress. 50+ web projects across real estate, SaaS and e-commerce, with a focus on performance, technical SEO and clean user interfaces.",
  keywords: [
    "Muhammad Hamza Khan",
    "Full-Stack Developer",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "WordPress",
    "Web Developer",
  ],
  authors: [{ name: "Muhammad Hamza Khan" }],
  openGraph: {
    title: "Muhammad Hamza Khan — Full-Stack Developer (Frontend-Focused)",
    description:
      "React.js, Next.js & WordPress developer. 50+ web projects across real estate, SaaS and e-commerce.",
    type: "website",
    images: [{ url: "/images/hero.jpg", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Hamza Khan — Full-Stack Developer (Frontend-Focused)",
    description:
      "React.js, Next.js & WordPress developer. 50+ web projects across real estate, SaaS and e-commerce.",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildPersonJsonLd()),
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
