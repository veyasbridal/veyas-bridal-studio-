import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veyas Bridal Studio | Beauty, Bridal & Self-Care",
  description: "Discover beauty and bridal services at Veyas Bridal Studio, Salem. Book your appointment online.",
  themeColor: "#f8f1ec",
  verification: {
    google: "qKkr9Q8sgT2qeR8sro4na8mFfBgx7Ya0xBUaceEAfcY",
      },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
