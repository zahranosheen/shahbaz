import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Mobile World",
  description: "Discover the latest smartphones and accessories",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-100">
        {/* ✅ Navbar */}
        <header className="bg-blue-700 text-white p-4 shadow-md">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Mobile World</h1>
            <div className="space-x-6">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <Link href="/about" className="hover:underline">
                About
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </div>
          </nav>
        </header>

        {/* ✅ Page Content */}
        <main className="flex-grow">{children}</main>

        {/* ✅ Footer */}
        <footer className="bg-blue-700 text-white text-center p-4">
          <p>© {new Date().getFullYear()} Mobile World. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
