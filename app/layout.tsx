import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "ATS | Modern Recruitment",
  description: "Next-generation Application Tracking System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${spaceGrotesk.variable} antialiased bg-slate-50 text-slate-900 min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900`}
      >
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky-nav">
          <div className="max-w-7xl mx-auto px-6 h-16">
            <div className="flex items-center justify-between h-full">
              <Link 
                href="/" 
                className="flex items-center gap-2 group"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
                  A
                </div>
                <span className="text-xl font-display font-bold text-slate-900 tracking-tight">
                  ATS
                </span>
              </Link>
              
              <div className="hidden md:flex items-center gap-8">
                {[
                  ['Browse Jobs', '/browse-jobs'],
                  ['Manage Jobs', '/manage-jobs'],
                  ['Employer', '/employer'],
                  ['Stats', '/dashboard'],
                ].map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 after:transition-all hover:after:w-full"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
        <main className="pt-16 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
