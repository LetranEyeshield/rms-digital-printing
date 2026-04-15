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
            <li className="footer-products-link relative">
              <Link
                id="product-footer"
                href="#"
                className={
                  pathname === "/mugs" ||
                  pathname === "/sintra" ||
                  pathname === "/money-envelopes" ||
                  pathname === "/ref-magnets" ||
                  pathname === "/loot-bags" ||
                  pathname === "/tote-bags"
                    ? "text-pink-600"
                    : "text-white hover:text-pink-600"
                }
              >
                Products
              </Link>
              <ul id="footer-products-nav">
                <li>
                  <Link
                    href="/mugs"
                    className={
                      pathname === "/mugs"
                        ? "text-pink-600"
                        : "text-white hover:text-pink-600"
                    }
                  >
                    Mugs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sintra"
                    className={
                      pathname === "/sintra"
                        ? "text-pink-600"
                        : "text-white hover:text-pink-600"
                    }
                  >
                    Sintra Boards
                  </Link>
                </li>
                <li>
                  <Link
                    href="/money-envelopes"
                    className={
                      pathname === "/money-envelopes"
                        ? "text-pink-600"
                        : "text-white hover:text-pink-600"
                    }
                  >
                    Money Envelopes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ref-magnets"
                    className={
                      pathname === "/ref-magnets"
                        ? "text-pink-600"
                        : "text-white hover:text-pink-600"
                    }
                  >
                    Ref Magnets
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loot-bags"
                    className={
                      pathname === "/loot-bags"
                        ? "text-pink-600"
                        : "text-white hover:text-pink-600"
                    }
                  >
                    Loot Bags
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tote-bags"
                    className={
                      pathname === "/tote-bags"
                        ? "text-pink-600"
                        : "text-white hover:text-pink-600"
                    }
                  >
                    Tote Bags
                  </Link>
                </li>
              </ul>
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
