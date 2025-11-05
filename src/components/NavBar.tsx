"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Film } from "lucide-react";
import { motion } from "framer-motion";
import { signOut, useSession } from "next-auth/react";
import { LogOut } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Upload", href: "/upload" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <nav className="bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 shadow-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Film className="text-purple-400 w-6 h-6" />
          <span className="text-lg font-bold text-white">
            Reels<span className="text-purple-500">Pro</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium transition-all ${active
                    ? "text-purple-400"
                    : "text-gray-300 hover:text-white"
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

        {/* Right: Profile or Login */}
        <div className="hidden md:flex items-center gap-4">
          {!session ? (
            <Link
              href="/login"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-full transition"
            >
              Login
            </Link>
          ) : (
            <motion.button
              onClick={() => signOut()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white 
             font-semibold rounded-lg shadow-md hover:shadow-purple-500/25 transition-all border border-purple-700"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </motion.button>
          )}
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
              className={`block text-sm font-medium ${pathname === link.href
                  ? "text-purple-400"
                  : "text-gray-300 hover:text-white"
                }`}
            >
              {link.name}
            </Link>
          ))}

          {!session ? (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-purple-400"
            >
              Login
            </Link>
          ) : (
            <motion.button
              onClick={() => signOut()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white 
             font-semibold rounded-lg shadow-md hover:shadow-purple-500/25 transition-all border border-purple-700"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </motion.button>
          )}
        </motion.div>
      )}
    </nav>
  );
}
