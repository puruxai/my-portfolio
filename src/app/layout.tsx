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
  themeColor: "#02040a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://purushothaman-ai.vercel.app"),
  title: {
    default: "Purushothaman | AI/ML Engineer & Generative AI Specialist",
    template: "%s | Purushothaman - AI/ML Engineer",
  },
  description:
    "Cinematic interactive AI/ML Engineer portfolio showcasing PyTorch, TensorFlow, Computer Vision (YOLOv8), NLP, and production ML pipelines.",
  keywords: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Deep Learning",
    "Computer Vision",
    "YOLOv8",
    "PyTorch",
    "TensorFlow",
    "Generative AI",
    "NLP",
    "FastAPI",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Purushothaman" }],
  creator: "Purushothaman",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://purushothaman-ai.vercel.app",
    title: "Purushothaman | AI/ML Engineer & Generative AI Specialist",
    description:
      "Award-worthy interactive portfolio featuring real-time 3D visualizers, machine learning pipelines, and vision models.",
    siteName: "Purushothaman Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Purushothaman | AI/ML Engineer",
    description:
      "Interactive 3D neural interface & machine learning engineering portfolio.",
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
    name: "Purushothaman",
    jobTitle: "AI/ML Engineer",
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "PyTorch",
      "TensorFlow",
      "YOLOv8",
      "NLP",
      "Generative AI",
    ],
    url: "https://purushothaman-ai.vercel.app",
    sameAs: [
      "https://github.com",
      "https://linkedin.com",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#02040a] text-slate-100 antialiased selection:bg-primary/30 selection:text-white">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
