'use client';
import { usePathname } from "next/dist/client/components/navigation";
import Link from "next/link";

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="w-full">
      <div className="row flex justify-between">
        <img src="/rms-logo.png" alt="Company Logo" loading="lazy"/>
        <nav>
          <ul className="flex gap-6">
            <li>
              <Link href="/"
               className=
                  "bg-blue-400 text-white hover:bg-pink-600 hover:text-gray-300"
                >Home</Link>
            </li>
            <li>
              <Link
                href="/about"
                className={
                  pathname === "/about" ? "bg-pink-600 font-bold text-gray-100" : "bg-blue-400 text-white hover:bg-pink-600 hover:text-gray-300"
                }
              >
                About Us
              </Link>
            </li>
            <li>
              <Link href="/products"
                className={
                  pathname === "/products" ? "bg-pink-600 font-bold text-gray-100" : "bg-blue-400 text-white hover:bg-pink-600 hover:text-gray-300"
                }
              >
                Products
              </Link>
            </li>
            <li>
              <Link href="/reviews"
                className={
                  pathname === "/reviews" ? "bg-pink-600 font-bold text-gray-100" : "bg-blue-400 text-white hover:bg-pink-600 hover:text-gray-300"
                }
              >
                Reviews
              </Link>
            </li>
            <li>
              <Link href="/contact"
                className={
                  pathname === "/contact" ? "bg-pink-600 font-bold text-gray-100" : "bg-blue-400 text-white hover:bg-pink-600 hover:text-gray-300"
                }
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
