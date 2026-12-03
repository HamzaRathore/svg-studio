"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLogo } from "@/contexts/LogoContext";

export default function MostDownloadedPage() {
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setSelectedLogo } = useLogo();

  const handleItemClick = (logo) => {
    setSelectedLogo(logo);
  };

  useEffect(() => {
    fetchTopDownloads();
  }, []);

  const fetchTopDownloads = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/alphabet/top-downloads?limit=30');
      const json = await res.json();

      if (json && json.status === true && json.data) {
        setLogos(json.data);
      } else {
        setLogos([]);
      }
    } catch (error) {
      console.error("Error fetching top downloads:", error);
      setLogos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header Section */}
      <section className="py-16 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-[#0F172A] mb-4">
            Most Downloaded Logos
          </h1>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            Discover the most popular logos downloaded by our community
          </p>
        </div>
      </section>

      {/* Logos Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="text-center py-12 text-[#64748B]">Loading...</div>
          ) : logos.length === 0 ? (
            <div className="text-center py-12 text-[#64748B]">
              No logos found
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 mb-8">
                {logos.map((logo, index) => (
                  <Link key={logo._id} href={`/editor/${logo._id}`} passHref onClick={() => handleItemClick(logo)}>
                    <div className="bg-white rounded-4xl shadow-sm p-6 flex flex-col items-center justify-between cursor-pointer hover:shadow-lg transition-shadow h-40 sm:h-44 md:h-48 relative">

                      <div className="flex-none w-20 h-16 sm:w-28 sm:h-20 flex items-center justify-center mb-3">
                        <img
                          src={logo.pictures?.[0] || logo.logo_url || '/assets/downloads/vault.png'}
                          alt={logo.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>

                      <div className="flex-none text-xs font-semibold text-[#94A3B8] text-center h-8 overflow-hidden">
                        {logo.name}
                      </div>

                      {/* Download Count */}
                      <div className="text-xs flex items-center justify-center text-gray-500">
                        {logo.download_count} downloads
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}