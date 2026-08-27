import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySync AI — Learn differently. Learn better.",
  description: "Adaptive learning powered by your Learning DNA, mood and goals.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
