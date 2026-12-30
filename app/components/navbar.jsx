"use client";

import React, { useEffect, useState } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Navbar = () => {
  const [isScroll, setIsScroll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", href: "#top" },
    { name: "About Me", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#work" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 px-5 lg:px-8 xl:px-[8%]
        py-4 transition-all duration-300 ${
          isScroll
            ? "bg-white/90 backdrop-blur-lg shadow-sm border-b border-gray-100"
            : "bg-white"
        }`}
      >
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a href="#top" onClick={closeMenu}>
            <Image
              src={assets.logo}
              alt="Fardia Faruque"
              className="w-28 cursor-pointer mr-8"
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8 text-[15px] text-gray-700 font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="relative hover:text-blue-600 transition-colors duration-300
                  after:absolute after:left-0 after:-bottom-1 after:w-0
                  after:h-[2px] after:bg-blue-600 after:transition-all
                  after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Buttons */}
          <div className="hidden lg:flex items-center gap-3">

            <a
              href="https://github.com/fardiafaruque-git"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full
              border border-gray-300 text-gray-800 text-sm font-medium
              hover:bg-gray-100 transition-all duration-300"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/fardia-faruque-83a9521b0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full
              bg-gray-900 text-white text-sm font-medium
              hover:bg-blue-600 transition-all duration-300"
            >
              Let's Connect ↗
            </a>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="block lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Image
              src={assets.menu_black}
              alt="Menu"
              className="w-6"
            />
          </button>

        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 bg-black/30 z-[60] transition-opacity duration-300
        lg:hidden ${
          menuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-72 h-screen
        bg-white z-[70] shadow-2xl lg:hidden
        transition-transform duration-300 ease-in-out
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >

        {/* Close Button */}
        <div className="flex justify-end p-6">
          <button onClick={closeMenu} aria-label="Close menu">
            <Image
              src={assets.close_black}
              alt="Close"
              className="w-5 cursor-pointer"
            />
          </button>
        </div>

        {/* Mobile Links */}
        <ul className="flex flex-col gap-7 px-10 py-8 text-gray-700 font-medium">

          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="hover:text-blue-600 transition-colors duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}

          <li className="border-t border-gray-200 pt-6">
            <a
              href="https://www.linkedin.com/in/fardia-faruque-83a9521b0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700"
            >
              LinkedIn ↗
            </a>
          </li>

          <li>
            <a
              href="https://github.com/fardiafaruque-git"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800"
            >
              GitHub ↗
            </a>
          </li>

        </ul>
      </div>
    </>
  );
};

export default Navbar;