"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useLogo } from "@/contexts/LogoContext";

export default function RandomSelection() {
  const [loadingMore, setLoadingMore] = useState(false);
  const [shuffleLoading, setShuffleLoading] = useState(false);
  const { randomLogos, randomLoading, fetchRandomLogos, setSelectedLogo } = useLogo();

  const handleItemClick = (item) => {
    setSelectedLogo(item);
  };

  const handleShuffle = async () => {
    setShuffleLoading(true);
    await fetchRandomLogos(true);
    setShuffleLoading(false);
  };

  const handleLoadMore = async () => {
    setLoadingMore(true);
    await fetchRandomLogos(true);
    setLoadingMore(false);
  };

  return (
    <section className="w-full py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-[#0F172A]">Random Selections</h3>
            <p className="text-sm text-[#64748B]">Discover hidden gems from the vault</p>
          </div>
          <div className="flex flex-col items-center">
            <button 
              onClick={handleShuffle}
              className="text-sm text-btn-color font-bold inline-flex items-center cursor-pointer"
            >
              Shuffle logos
              <img src="/assets/random/shuffle.svg" alt="Shuffle logos" className="pl-1 h-4 w-4" />
            </button>
            {shuffleLoading && (
              <div className="mt-2 text-sm text-[#64748B]">Loading...</div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6">
          {randomLogos.map((item, i) => (
            <Link key={item._id || i} href={`/editor/${item._id}`} passHref onClick={() => handleItemClick(item)}>
              <div className="bg-white rounded-3xl shadow-sm px-4 sm:px-6 py-8 sm:py-12 flex flex-col items-center justify-between cursor-pointer hover:shadow-lg transition-shadow h-40 sm:h-44 md:h-48">
                <div className="flex-none w-20 h-16 sm:w-20 sm:h-16 flex items-center justify-center mb-3">
                  <img 
                    src={item.pictures?.[0] || "/assets/random/dept.png"} 
                    alt={item.name || "Logo"} 
                    className="max-w-full max-h-full object-contain" 
                  />
                </div>
                <div className="flex-none text-xs text-[#94A3B8] font-bold uppercase text-center h-12 overflow-hidden">
                  {item.name || "LOGO"}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <div className="flex flex-col items-center">
            <button 
              onClick={handleLoadMore}
              className="bg-black text-white px-6 py-3 rounded-full shadow-md hover:bg-gray-800 hover:cursor-pointer transition-colors"
            >
              Load More Random Logos
            </button>
            {loadingMore && (
              <div className="mt-2 text-sm text-[#64748B]">Loading...</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
