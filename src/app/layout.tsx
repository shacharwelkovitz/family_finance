import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Together — Family finances",
  description: "A clear view of your family income and expenses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
