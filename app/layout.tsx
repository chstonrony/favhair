import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.favhair.co.kr"),
  title: {
    default: "페이브헤어 | 평내호평 미용실",
    template: "%s | 페이브헤어",
  },
  description: "한 자리에서 17년, 남양주 평내호평역 헤어살롱 페이브헤어.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "qxDeRFyYPs1GawJB0ThgtCqfzWgmC4zkEQmspA4k9-0",
    other: {
      "msvalidate.01": "B82A2F555F04ADB360CCA4C0B11CEC64",
      "naver-site-verification": "23c4360480caa896d94465b393eaa78c3d271410",
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
