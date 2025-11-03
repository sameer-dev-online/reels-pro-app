"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Film, User } from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Explore", href: "/explore" },
  { name: "Upload", href: "/upload" },
  { name: "My Reels", href: "/my-reels" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 shadow-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Film className="text-purple-400 w-6 h-6" />
          <span className="text-lg font-bold text-white">Reels<span className="text-purple-500">Pro</span></span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium transition-all ${
                  active ? "text-purple-400" : "text-gray-300 hover:text-white"
                }`}
              >
                {link.name}
                {active && (
                  <motion.div
                    layoutId="activeLink"
                    className="absolute left-0 -bottom-1 h-[2px] w-full bg-purple-500 rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Profile Icon */}
        <div className="hidden md:block">
          <Link href="/profile">
            <div className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition">
              <User className="w-5 h-5 text-gray-200" />
            </div>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-200 hover:text-white"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-gray-900 border-t border-gray-800 px-6 py-4 space-y-3"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block text-sm font-medium ${
                pathname === link.href
                  ? "text-purple-400"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/profile"
            onClick={() => setMenuOpen(false)}
            className="block text-sm font-medium text-gray-300 hover:text-white"
          >
            Profile
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
