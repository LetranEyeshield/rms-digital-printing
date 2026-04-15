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

        <button onClick={() => setMenuOpen(!menuOpen)} className="menu-button">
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
                className={pathname === "/about" ? "active-link" : "the-link"}
              >
                About Us
              </Link>
            </li>

            <li className="header-products-link">
              <Link
                href="#"
                onClick={() => setMenuOpen(false)}
                className={
                  pathname === "/mugs" ||
                  pathname === "/sintra" ||
                  pathname === "/money-envelopes" ||
                  pathname === "/ref-magnets" ||
                  pathname === "/loot-bags" ||
                  pathname === "/tote-bags"
                    ? "active-link"
                    : "relative"
                }
              >
                Products
              </Link>
              <ul id="header-products-nav">
                <li>
                  <Link
                    href="/mugs"
                    onClick={() => setMenuOpen(false)}
                    className={pathname === "/mugs" ? "active-link" : ""}
                  >
                    Mugs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sintra"
                    onClick={() => setMenuOpen(false)}
                    className={pathname === "/sintra" ? "active-link" : ""}
                  >
                    Sintra Boards
                  </Link>
                </li>
                <li>
                  <Link
                    href="/money-envelopes"
                    onClick={() => setMenuOpen(false)}
                    className={
                      pathname === "/money-envelopes" ? "active-link" : ""
                    }
                  >
                    Money Envelopes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ref-magnets"
                    onClick={() => setMenuOpen(false)}
                    className={pathname === "/ref-magnets" ? "active-link" : ""}
                  >
                    Ref Magnets
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loot-bags"
                    onClick={() => setMenuOpen(false)}
                    className={pathname === "/loot-bags" ? "active-link" : ""}
                  >
                    Loot Bags
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tote-bags"
                    onClick={() => setMenuOpen(false)}
                    className={pathname === "/tote-bags" ? "active-link" : ""}
                  >
                    Tote Bags
                  </Link>
                </li>
              </ul>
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
