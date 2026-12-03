"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useLogo } from "@/contexts/LogoContext";

export default function AlphabeticalPage() {
  const [selectedLetter, setSelectedLetter] = useState('a');
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [visibleCount, setVisibleCount] = useState(30);
  const [loadingMore, setLoadingMore] = useState(false);

  const { setSelectedLogo } = useLogo();

  const handleItemClick = (logo) => {
    setSelectedLogo(logo);
  };

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const numbers = '123456789'.split('');
  const allLetters = [...letters, ...numbers];

  useEffect(() => {
    if (searchQuery.trim()) {
      searchLogos(searchQuery);
    } else {
      fetchLogos(selectedLetter);
    }
  }, [selectedLetter]);

  useEffect(() => {
    if (searchQuery.trim()) {
      searchLogos(searchQuery);
    }
  }, [searchQuery]);

  const fetchLogos = async (letter) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/alphabet/logos?alphabet=${letter}&limit=1000`); // Load more logos
      const json = await res.json();

      if (json && json.status === true) {
        if (json.type === 'filtered') {
          setLogos(json.data);
          setTotalCount(json.count);
        } else {
          // For grouped response, flatten the logos
          const allLogos = json.data.flatMap(group => group.logos);
          setLogos(allLogos);
          setTotalCount(allLogos.length);
        }
      } else {
        setLogos([]);
        setTotalCount(0);
      }
    } catch (error) {
      console.error("Error fetching logos:", error);
      setLogos([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  const searchLogos = async (query) => {
    setIsSearching(true);
    try {
      const res = await fetch(`/api/alphabet/search?name=${encodeURIComponent(query)}&limit=1000`);
      const json = await res.json();

      if (json && json.status === true && json.data) {
        setLogos(json.data);
        setTotalCount(json.data.length);
      } else {
        setLogos([]);
        setTotalCount(0);
      }
    } catch (error) {
      console.error("Search error:", error);
      setLogos([]);
      setTotalCount(0);
    } finally {
      setIsSearching(false);
    }
  };

  const handleLetterClick = (letter) => {
    setSelectedLetter(letter.toLowerCase());
    setSearchQuery("");
    setVisibleCount(30);
    setIsFilterOpen(false);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setVisibleCount(30);
      searchLogos(searchQuery);
    } else {
      // If search is empty, go back to letter filtering
      setVisibleCount(30);
      fetchLogos(selectedLetter);
    }
  };

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // Clear search results when input is empty
    if (!value.trim()) {
      setVisibleCount(30);
      fetchLogos(selectedLetter);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setVisibleCount(30);
    fetchLogos(selectedLetter);
  };

  const handleSeeMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 30);
      setLoadingMore(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Search and Filter Section */}
      <section className="py-8 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Search Bar */}
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-full max-w-2xl rounded-3xl bg-white shadow-[0_8px_30px_rgba(2,6,23,0.12)] transition-shadow">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                <img src="/assets/search.svg" alt="search" className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search logos..."
                value={searchQuery}
                onChange={handleSearchInputChange}
                onKeyPress={handleKeyPress}
                className="w-full rounded-3xl py-4 pl-12 pr-20 border border-transparent focus:outline-none focus:ring-2 focus:ring-gray-200 text-sm bg-transparent z-0"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-16 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 z-10"
                >
                  ✕
                </button>
              )}
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black text-white px-4 py-2.5 rounded-2xl shadow-md text-sm"
              >
                Search
              </button>
            </div>
          </div>

          {/* Filter Button */}
          <div className="flex justify-center">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-2xl transition-colors hover:cursor-pointer"
            >
              <span className="text-sm font-medium text-gray-700  ">
                {searchQuery ? `Search Results` : `Filter by ${selectedLetter.toUpperCase()}`}
              </span>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Modal */}
      {isFilterOpen && (
        <div className="fixed inset-0 border bg-opacity-10 backdrop-blur-lg z-50 flex items-center justify-center p-4" style={{ backdropFilter: 'blur(8px)' }}>
          <div className="bg-white border border-gray-200 rounded-3xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Filter by Letter</h3>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-96">
              {/* Letters A-Z */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Letters</h4>
                <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-13 gap-2">
                  {letters.map((letter) => (
                    <button
                      key={letter}
                      onClick={() => handleLetterClick(letter)}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors hover:cursor-pointer ${
                        selectedLetter === letter.toLowerCase()
                          ? 'bg-black text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {letter}
                    </button>
                  ))}
                </div>
              </div>

              {/* Numbers 0-9 */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">Numbers</h4>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {numbers.map((number) => (
                    <button
                      key={number}
                      onClick={() => handleLetterClick(number)}
                      className={`px-4 py-3 rounded-xl text-sm font-medium hover:cursor-pointer transition-colors ${
                        selectedLetter === number.toLowerCase()
                          ? 'bg-black text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {number}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          </div>
        
      )}

      {/* Logos Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#0F172A]">
                {searchQuery ? `Search Results for "${searchQuery}"` : `Logos starting with "${selectedLetter.toUpperCase()}"`}
              </h1>
              <p className="text-sm text-[#64748B]">
                {loading || isSearching ? "Loading..." : `Found ${totalCount} logos`}
              </p>
            </div>
          </div>

          {loading || isSearching ? (
            <div className="text-center py-12 text-[#64748B]">Loading...</div>
          ) : logos.length === 0 ? (
            <div className="text-center py-12 text-[#64748B]">
              {searchQuery ? `No logos found for "${searchQuery}"` : `No logos found for "${selectedLetter.toUpperCase()}"`}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 mb-8">
                {logos.slice(0, visibleCount).map((logo) => (
                  <Link key={logo._id} href={`/editor/${logo._id}`} passHref onClick={() => handleItemClick(logo)}>
                    <div className="bg-white rounded-4xl shadow-sm p-6 flex flex-col items-center justify-between cursor-pointer hover:shadow-lg transition-shadow h-40 sm:h-44 md:h-48">
                      <div className="flex-none w-20 h-16 sm:w-28 sm:h-20 flex items-center justify-center mb-3">
                        <img
                          src={logo.logo_url || logo.pictures?.[0] || '/assets/downloads/vault.png'}
                          alt={logo.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <div className="flex-none text-xs font-semibold text-[#94A3B8] text-center h-12 overflow-hidden">
                        {logo.name}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* See More Button */}
              {logos.length > visibleCount && (
                <div className="flex justify-center mt-8">
                  <div className="flex flex-col items-center">
                    <button
                      onClick={handleSeeMore}
                      className="bg-black text-white px-6 py-3 rounded-full shadow-md hover:bg-gray-800 hover:cursor-pointer transition-colors"
                      disabled={loadingMore}
                    >
                      See More
                    </button>
                    {loadingMore && (
                      <div className="mt-2 text-sm text-[#64748B]">Loading...</div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}