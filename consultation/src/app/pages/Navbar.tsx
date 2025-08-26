"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Home, Info, Users, Calendar, Phone, Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20); // add glass morph when scrolled
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { name: "Home", href: "/", icon: <Home size={18} /> },
    { name: "Consultants", href: "/consultants", icon: <Users size={18} /> },
    { name: "Book", href: "/book", icon: <Calendar size={18} /> },
    { name: "About", href: "/about", icon: <Info size={18} /> },
    { name: "Contact", href: "#contact", icon: <Phone size={18} /> },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/30 backdrop-blur-md border-b border-white/20 shadow-sm"
          : "bg-white shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex items-center justify-between h-16">
        {/* Logo with Home link */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white">
            <Users size={18} />
          </div>
          <span className="text-xl font-bold">
            <span className="text-indigo-600">Consult</span>
            <span className="text-purple-600">Pro</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-2">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                isActive(link.href)
                  ? "bg-indigo-100 text-indigo-600"
                  : "text-black hover:text-indigo-600"
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label="Toggle menu"
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-black hover:bg-gray-100"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link href="#login">
            <button className="text-gray-700 font-medium hover:text-indigo-600">
              Login
            </button>
          </Link>
          <Link href="#signup">
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition">
              Sign Up
            </button>
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-gray-100 bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col space-y-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive(link.href)
                    ? "bg-indigo-100 text-indigo-600"
                    : "text-black hover:text-indigo-600"
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
            <div className="pt-2 flex items-center gap-2">
              <Link href="#login" className="flex-1">
                <button className="w-full text-gray-700 font-medium hover:text-indigo-600">Login</button>
              </Link>
              <Link href="#signup" className="flex-1">
                <button className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition">Sign Up</button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
