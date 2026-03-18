import "./globals.css";

export const metadata = {
  title: "Balloonza | Balloons, cakes, candles and party details",
  description:
    "A design-led landing page for Balloonza, built around balloons first and ready to grow into cakes, candles, gifting and curated party goods.",
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
