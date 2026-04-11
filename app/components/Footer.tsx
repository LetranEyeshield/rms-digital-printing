"use client";
import { usePathname } from "next/dist/client/components/navigation";
import Link from "next/link";

export default function Footer() {
  
  const pathname = usePathname();
  return (
    <footer className="w-full">
      <div className="row text-center py-6">
        <nav>
          <ul className="flex gap-6">
            <li>
              <Link href="/" className="text-white hover:text-pink-600">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={
                  pathname === "/about"
                    ? "text-pink-600"
                    : "text-white hover:text-pink-600"
                }
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className={
                  pathname === "/products"
                    ? "text-pink-600"
                    : "text-white hover:text-pink-600"
                }
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/reviews"
                className={
                  pathname === "/reviews"
                    ? "text-pink-600"
                    : "text-white hover:text-pink-600"
                }
              >
                Reviews
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={
                  pathname === "/contact"
                    ? "text-pink-600"
                    : "text-white hover:text-pink-600"
                }
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
        <p className="text-sm text-gray-600">
          &copy; {new Date().getFullYear()} RMS Digital Printing. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
