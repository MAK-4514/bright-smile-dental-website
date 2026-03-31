import "./globals.css";

export const metadata = {
  title: "BrightSmile Dental — Modern Dental Care & Smart Booking",
  description:
    "Experience premium dental care with smart consultations, instant booking, and personalized treatment plans. Book your free consultation today.",
  keywords:
    "dental clinic, dentist, dental care, teeth whitening, dental implants, orthodontics, family dentist",
  openGraph: {
    title: "BrightSmile Dental — Modern Dental Care & Smart Booking",
    description:
      "Experience premium dental care with smart consultations and instant booking.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
