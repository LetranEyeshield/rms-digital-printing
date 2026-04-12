"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";


export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="row flex justify-between">
        <img src="/rms-logo.png" alt="Company Logo" />

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="menu-button"
        >
          {menuOpen ? "Close ✕" : "Menu ☰"}
        </button>

        <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <ul>
            <li>
              <Link href="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className={pathname === "/about" ? "active-link" : ""}
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                href="/products"
                onClick={() => setMenuOpen(false)}
                className={pathname === "/products" ? "active-link" : ""}
              >
                Products
              </Link>
            </li>

            <li>
              <Link
                href="/reviews"
                onClick={() => setMenuOpen(false)}
                className={pathname === "/reviews" ? "active-link" : ""}
              >
                Reviews
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className={pathname === "/contact" ? "active-link" : ""}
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