import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "vazirmatn/Vazirmatn-font-face.css";
import "./styles/tokens.css";
import "./globals.css";
import "./styles/site.css";

const meQuran = localFont({
  src: "./fonts/me_quran.ttf",
  variable: "--font-me-quran",
  display: "swap",
  fallback: ["Vazirmatn", "serif"],
});

export const metadata: Metadata = {
  title: {
    default: "مسجد خامس آل عبا علیهم السلام",
    template: "%s | مسجد خامس آل عبا",
  },
  description:
    "پایگاه اطلاع‌رسانی مسجد خامس آل عبا علیهم السلام؛ ثبت‌نام اعتکاف، برنامه‌های مذهبی و اطلاعات تماس.",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "مسجد خامس آل عبا علیهم السلام",
    images: ["/images/welcome.jpg"],
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f4a36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={meQuran.variable}>
      <body>{children}</body>
    </html>
  );
}
