import "./globals.css";

const title = "Benjamín Paredes Brain | Full Stack Developer";
const description = "Full Stack Developer based in Córdoba, Argentina. I build management systems, internal tools and websites for businesses.";

export const metadata = {
  metadataBase: new URL("https://benjaminparedes.com"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
  verification: {
    google: "G_QIrTmva-_-QjRgOskQrnVZrPtlYT3W5oTxXA0kx3E",
  },
  alternates: { canonical: "/" },
  icons: "/img/web/ufo.webp",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
