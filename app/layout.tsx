import type { Metadata, Viewport } from "next";
import "vazirmatn/Vazirmatn-font-face.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ثبت‌نام اعتکاف ۱۴۰۵ | مسجد خامس آل عبا علیهم السلام",
  description: "ثبت‌نام مراسم معنوی اعتکاف ایام‌البیض ماه رجب",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f4a36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
