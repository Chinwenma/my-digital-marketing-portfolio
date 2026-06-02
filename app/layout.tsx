import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./components/layout/nav/NavBar";
import Footer from "./components/layout/footer/Footer";

// openGraph({
//   title: "My Digital Marketing Portfolio",
//   description:
//     "Showcasing my work in digital marketing, including SEO, content creation, and social media management.",
//   url: "https://mydigitalmarketingportfolio.netlify.app/",
//   siteName: "My Digital Marketing Portfolio",
//   images: [
//     {
//       url: "https://mydigitalmarketingportfolio.netlify.app/og-image.jpg",
//       width: 1200,
//       height: 630,
//       alt: "My Digital Marketing Portfolio",
//     },
//   ],
// });
export const metadata: Metadata = {
  title: "My Digital Marketing Portfolio",
  description: "Showcasing my work in digital marketing, including SEO, content creation, and social media management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="flex flex-col min-h-screen">
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
