"use client";
import { useState } from "react";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import LatestDownloads from "@/components/LatestDownloads";
import RandomSelection from "@/components/RandomSelection";
import { useLogo } from "@/contexts/LogoContext";

export default function HomePage() {
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const { setSelectedLogo } = useLogo();

  const handleItemClick = (item) => {
    setSelectedLogo(item);
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }

    setIsSearching(true);
    try {
      const res = await fetch(`/api/alphabet/search?name=${encodeURIComponent(query)}`);
      const json = await res.json();
      if (json && json.status === true && json.data) {
        setSearchResults(json.data);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchResults(null);
  };

  return (
    <main className="min-h-screen bg-zinc-50">
      <HeroSection onSearch={handleSearch} onClear={clearSearch} />
      
      {searchResults !== null ? (
        <section className="w-full py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">Search Results</h3>
                <p className="text-sm text-[#64748B]">
                  {isSearching ? "Searching..." : `Found ${searchResults.length} results`}
                </p>
              </div>
              <button 
                onClick={clearSearch}
                className="text-xs md:text-sm text-btn-color font-bold"
              >
                Clear Search
              </button>
            </div>

            {isSearching ? (
              <div className="text-center py-12 text-[#64748B]">Loading...</div>
            ) : searchResults.length === 0 ? (
              <div className="text-center py-12 text-[#64748B]">No results found</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {searchResults.map((item) => (
                  <Link key={item._id} href={`/editor/${item._id}`} passHref onClick={() => handleItemClick(item)}>
                    <div className="bg-white rounded-4xl shadow-sm p-6 sm:p-8 flex flex-col items-center justify-between cursor-pointer hover:shadow-lg transition-shadow h-40 sm:h-44 md:h-48">
                      <div className="flex-none w-20 h-16 sm:w-28 sm:h-20 flex items-center justify-center mb-3">
                        <img 
                          src={item.pictures?.[0] || '/assets/downloads/vault.png'} 
                          alt={item.name} 
                          className="max-w-full max-h-full object-contain" 
                        />
                      </div>
                      <div className="flex-none text-xs font-semibold text-[#94A3B8] text-center h-12 overflow-hidden">
                        {item.name}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          <LatestDownloads />
          <RandomSelection />
        </>
      )}
    </main>
  );
}
