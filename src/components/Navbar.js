"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav className="hero-section border-b border-[#E2E8F080]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="rounded-md p-1.5">
              <Image src="/assets/navbar/logo.svg" alt="LogoVault" width={136} height={42} />
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/alphabetical"
              className="text-[#475569] hover:text-gray-900 text-sm font-medium transition-colors"
            >
              Alphabetical
            </Link>
            <Link
              href="/most-downloaded"
              className="text-[#475569] hover:text-gray-900 text-sm font-medium transition-colors"
            >
              Most Downloaded
            </Link>
            <Link
              href="/blog"
              className="text-[#475569] hover:text-gray-900 text-sm font-medium transition-colors"
            >
              Blog
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Mobile menu toggle (small screens only) */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden text-gray-700 hover:text-gray-900 p-2 rounded"
            >
              {mobileOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>

            <Link
              href="/editor/upload"
              className="hidden bg-btn-color hover:bg-[#92d629] px-4 py-2 rounded-2xl text-sm font-bold transition-colors md:flex items-center space-x-2"
            >
              <Image src="/assets/navbar/plus.svg" alt="Add" width={8} height={8} />
              <span>Edit Logo</span>
            </Link>
            <button className="text-gray-700 hover:text-gray-900">
             <Image src="/assets/navbar/avatar.svg" alt="Menu" width={18} height={16} />
            </button>
          </div>
        </div>
      </div>
    {/* </div> */}

    {/* Mobile menu panel: */}
    {mobileOpen && (
      <div className="fixed inset-x-0 top-16 z-50 md:hidden bg-white border-t border-[#E2E8F080] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col space-y-3">
            <Link
              href="/alphabetical"
              onClick={() => setMobileOpen(false)}
              className="text-[#475569] hover:text-gray-900 text-sm font-medium transition-colors py-2"
            >
              Alphabetical
            </Link>
            <Link
              href="/most-downloaded"
              onClick={() => setMobileOpen(false)}
              className="text-[#475569] hover:text-gray-900 text-sm font-medium transition-colors py-2"
            >
              Most Downloaded
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors py-2"
            >
              Blog
            </Link>

            <div className="pt-2 border-t border-gray-200">
              <Link
                href="/add-logo"
                onClick={() => setMobileOpen(false)}
                className="block bg-btn-color hover:bg-[#92d629] px-4 py-2 rounded-2xl text-sm font-bold transition-colors text-center"
              >
                Edit Logo
              </Link>
            </div>
          </div>
        </div>
      </div>
    )}
  </nav>
  );
}
