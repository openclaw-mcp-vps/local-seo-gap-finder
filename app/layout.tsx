import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local SEO Gap Finder – Find Untapped Local Search Opportunities",
  description: "Analyze local competitors' Google My Business, identify keyword gaps and review response opportunities for your local business."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ce189a9c-632f-423c-9b51-d3223fdcbcae"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
