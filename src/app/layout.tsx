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
  metadataBase: new URL("https://puruxai.vercel.app"),
  title: {
    default: "Purusottam Dash | AI/ML Engineer & Generative AI Specialist",
    template: "%s | Purusottam Dash - AI/ML Engineer",
  },
  description:
    "Cinematic interactive AI/ML Engineer portfolio of Purusottam Dash showcasing PyTorch, TensorFlow, Computer Vision (YOLOv8), NLP, and production ML pipelines.",
  keywords: [
    "Purusottam Dash",
    "puruxai",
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
  authors: [{ name: "Purusottam Dash" }],
  creator: "Purusottam Dash",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://puruxai.vercel.app",
    title: "Purusottam Dash | AI/ML Engineer & Generative AI Specialist",
    description:
      "Award-worthy interactive portfolio of Purusottam Dash featuring real-time 3D visualizers, machine learning pipelines, and vision models.",
    siteName: "Purusottam Dash Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Purusottam Dash | AI/ML Engineer",
    description:
      "Interactive 3D neural interface & machine learning engineering portfolio of Purusottam Dash.",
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
    jobTitle: "AI/ML Engineer",
    email: "purusottamdash0@gmail.com",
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
    url: "https://puruxai.vercel.app",
    sameAs: [
      "https://github.com/puruxai",
      "https://www.linkedin.com/in/purusottam-dash-b51a3a329",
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
