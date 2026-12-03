"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useLogo } from "@/contexts/LogoContext";

export default function LatestDownloads() {
  const { latestDownloads, latestLoading, fetchLatestDownloads, setSelectedLogo } = useLogo();

  const handleItemClick = (item) => {
    setSelectedLogo(item);
  };

  return (
    <section className="w-full py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-[#0F172A]">Latest Downloads</h3>
            <p className="text-sm text-[#64748B]">Latest assets downloaded by users</p>
          </div>
          {/* <a className="text-xs md:text-sm text-btn-color mb-4.5 md:mb-0 font-bold inline-flex items-center hover:cursor-pointer" href="#">
            View all latest
            <img src="/assets/downloads/next.svg" alt="Shuffle logos" className="hidden md:block md:pl-1 h-4 w-4" />
          </a> */}
        </div>

        {latestLoading ? (
          <div className="text-center py-12 text-[#64748B]">Loading...</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {latestDownloads.map((it) => (
              <Link key={it._id} href={`/editor/${it._id}`} passHref onClick={() => handleItemClick(it)}>
                <div className="bg-white rounded-4xl shadow-sm p-6 sm:p-8 flex flex-col items-center justify-between cursor-pointer hover:shadow-lg transition-shadow h-40 sm:h-44 md:h-48">
                  <div className="flex-none w-20 h-16 sm:w-28 sm:h-20 flex items-center justify-center mb-3">
                    <img src={it.pictures?.[0] || '/assets/downloads/vault.png'} alt={it.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="flex-none text-xs font-semibold text-[#94A3B8] text-center h-12 overflow-hidden">{it.name}</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
