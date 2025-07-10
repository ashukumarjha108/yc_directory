import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "@/app/globals.css"; // Adjusted to reflect actual location
import "easymde/dist/easymde.min.css";

export const metadata: Metadata = {
  title: "YC Directory",
  description: "Pitch, Vote and Grow",
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-work-sans">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
