'use client'
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="md:flex md:justify-between md:items-start">
          <div className="mb-8 md:mb-0">
            <Link href="/" className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-amber-600 text-white font-semibold">S</span>
              <span className="text-lg font-semibold">Suleman</span>
            </Link>
            <p className="mt-4 text-gray-600 max-w-md">
              Handcrafted jewelry UI demos and premium ecommerce experiences.
              Built with care — perfect for high-end brands.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="text-sm font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/about" className="hover:text-amber-600">About</Link></li>
                <li><Link href="/blog" className="hover:text-amber-600">Blog</Link></li>
                <li><Link href="/careers" className="hover:text-amber-600">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/help" className="hover:text-amber-600">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-amber-600">Contact</Link></li>
                <li><Link href="/shipping" className="hover:text-amber-600">Shipping</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Follow</h4>
              <div className="flex items-center gap-3">
                {/* placeholder social icons */}
                <a href="#" aria-label="Instagram" className="p-2 rounded-md hover:bg-gray-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.5A4.5 4.5 0 1016.5 13 4.5 4.5 0 0012 8.5zm6-.75a1.125 1.125 0 11-1.125-1.125A1.125 1.125 0 0118 7.75z"/></svg>
                </a>
                <a href="#" aria-label="Pinterest" className="p-2 rounded-md hover:bg-gray-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-3.63 19.34c-.05-.83-.1-2.11.02-3.02.11-.85.72-5.44.72-5.44s-.18-.36-.18-.9c0-.84.49-1.46 1.1-1.46.52 0 .77.39.77.86 0 .52-.33 1.3-.5 2.02-.14.61.3 1.1.9 1.1 1.08 0 1.92-1.14 1.92-2.78 0-1.45-1.04-2.47-2.52-2.47-1.72 0-2.74 1.28-2.74 2.6 0 .52.2 1.08.45 1.38.05.06.06.11.05.17-.05.19-.17.61-.19.69-.03.11-.11.14-.25.08-.92-.43-1.5-1.77-1.5-2.85 0-2.32 1.69-4.45 4.87-4.45 2.56 0 4.55 1.82 4.55 4.26 0 2.54-1.6 4.58-3.83 4.58-.75 0-1.46-.39-1.7-.85 0 0-.4 1.53-.5 1.86-.15.54-.45 1.08-.72 1.5A10 10 0 1012 2z"/></svg>
                </a>
                <a href="#" aria-label="Facebook" className="p-2 rounded-md hover:bg-gray-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2V12h2.2V9.8c0-2.1 1.26-3.3 3.2-3.3.93 0 1.9.17 1.9.17v2.1h-1.07c-1.06 0-1.39.66-1.39 1.34V12h2.36l-.38 2.9h-1.98v7A10 10 0 0022 12z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Suleman — Built with ❤️
        </div>
      </div>
    </footer>
  );
}
