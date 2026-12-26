import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#EFE9E4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://purusottamdash.vercel.app"),
  title: {
    default: "Purusottam Dash | AI/ML Engineering Student",
    template: "%s | Purusottam Dash",
  },
  description:
    "Portfolio of Purusottam Dash, a B.Tech CSE (AI & ML) student at ITER, SOA University building deep learning, NLP, computer vision, and full-stack AI applications.",
  keywords: [
    "Purusottam Dash",
    "puruxai",
    "AI/ML Engineering Student",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "PyTorch",
    "TensorFlow",
    "YOLOv8",
    "FastAPI",
    "React",
    "Bhubaneswar India",
    "ITER SOA University",
  ],
  authors: [{ name: "Purusottam Dash" }],
  creator: "Purusottam Dash",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://purusottamdash.vercel.app",
    title: "Purusottam Dash | AI/ML Engineering Student",
    description:
      "Projects, experience, and skills of Purusottam Dash across deep learning, computer vision, and full-stack engineering.",
    siteName: "Purusottam Dash Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Purusottam Dash | AI/ML Engineering Student",
    description:
      "Projects, experience, and skills of Purusottam Dash across deep learning, computer vision, and full-stack engineering.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Purusottam Dash",
    jobTitle: "AI/ML Engineering Student",
    email: "purusottamdash0@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      addressCountry: "India",
    },
    alumniOf:
      "Institute of Technical Education and Research (ITER), Siksha 'O' Anusandhan University",
    knowsAbout: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "PyTorch",
      "TensorFlow",
      "YOLOv8",
      "FastAPI",
      "React",
      "Python",
      "SQL",
    ],
    url: "https://purusottamdash.vercel.app",
    sameAs: [
      "https://github.com/puruxai",
      "https://www.linkedin.com/in/purusottam-dash-b51a3a329",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#EFE9E4] text-[#141414] antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
