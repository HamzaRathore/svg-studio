"use client";
import { useState, useEffect } from "react";

export default function HeroSection({ onSearch, onClear }) {
  const [placeholder, setPlaceholder] = useState("Search for Facebook, Tesla or Coca Cola...");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const updatePlaceholder = () => {
      if (window.innerWidth < 768) {
        setPlaceholder("Search logos...");
      } else {
        setPlaceholder("Search for Facebook, Tesla or Coca Cola...");
      }
    };

    updatePlaceholder();
    window.addEventListener('resize', updatePlaceholder);

    return () => window.removeEventListener('resize', updatePlaceholder);
  }, []);

  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // Clear search results when input is empty
    if (!value.trim() && onClear) {
      onClear();
    }
  };

  return (
    <section className="hero-section w-full py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center px-3 py-1 border border-[#E2E8F0] rounded-full bg-[#F1F5F9] shadow-sm mb-6">
          <span className="w-2 h-2 bg-btn-color rounded-full mr-2" />
          <span className="text-xs font-semibold text-[#475569]">v2.0 Minimal Update</span>
        </div>

        <h1 className="text-4xl md:text-7xl font-bold text-[#0F172A] leading-tight">
          Download vector logos
          <br />
          <span className="text-4xl md:text-7xl text-[#94A3B8] font-medium">of brands you love.</span>
        </h1>

        <p className="mt-6 text-base text-[#475569] max-w-2xl mx-auto">
          Access a massive library of high-quality SVG logos.
          <br />
          Simple, fast, and free for designers worldwide.
        </p>

        <div className="mt-8 flex items-center justify-center">
          <div className="relative w-full max-w-2xl rounded-3xl overflow-hidden bg-white shadow-[0_10px_30px_rgba(2,6,23,0.08)] hover:shadow-[0_14px_40px_rgba(2,6,23,0.12)] transition-shadow">
            <div className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2">
              <img src="/assets/search.svg" alt="search" className="w-4 h-4" />
            </div>
            <input
              aria-label="Search logos"
              placeholder={placeholder}
              value={searchQuery}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className="w-full rounded-3xl py-4 sm:py-5.5 pl-12 sm:pl-14 pr-20 sm:pr-28 border border-transparent focus:outline-none focus:ring-2 focus:ring-gray-200 text-sm sm:text-base"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black text-white px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-2xl shadow-md text-sm sm:text-base hover:bg-gray-800 hover:cursor-pointer transition-colors"
            >
              Search
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-col md:flex-row justify-center text-sm text-gray-500">
          Trending:
          <span className="ml-2 flex justify-center md:flex-row space-y-2 md:space-y-0 space-x-1.5 md:space-x-3">
            <a className="text-[#64748B] underline">Technology</a>
            <a className="text-[#64748B] underline">Automotive</a>
            <a className="text-[#64748B] underline">Crypto</a>
            <a className="text-[#64748B] underline">Social Media</a>
          </span>
        </div>
      </div>
    </section>
  );
}
