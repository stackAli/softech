import type { Metadata } from "next";
import Link from "next/link";
import "./styles.css";

export const metadata: Metadata = {
  title: {
    default: "Society Events",
    template: "%s | Society Events",
  },
  description: "Upcoming workshops, hackathons and talks.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
            <Link href="/" className="text-lg font-bold">
              Society Events
            </Link>
            <Link href="/admin" className="text-sm text-gray-500 hover:text-gray-900">
              Admin
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl p-4 md:p-8">{children}</main>
      </body>
    </html>
  );
}