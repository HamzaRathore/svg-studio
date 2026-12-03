'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const LogoContext = createContext();

export function LogoProvider({ children }) {
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [latestDownloads, setLatestDownloads] = useState([]);
  const [randomLogos, setRandomLogos] = useState([]);
  const [latestLoading, setLatestLoading] = useState(false);
  const [randomLoading, setRandomLoading] = useState(false);

  const fetchLatestDownloads = async () => {
    if (latestDownloads.length > 0) return; 
    try {
      setLatestLoading(true);
      const res = await fetch('/api/alphabet/latest-downloads?limit=8');
      const json = await res.json();
      if (json && json.status && json.data) {
        setLatestDownloads(json.data);
      }
    } catch (err) {
      console.error('Error fetching latest downloads', err);
    } finally {
      setLatestLoading(false);
    }
  };

  const fetchRandomLogos = async (force = false) => {
    if (!force && randomLogos.length > 0) return; 
    try {
      setRandomLoading(true);
      const response = await fetch("/api/alphabet/random");
      const result = await response.json();
      if (result.status && result.data) {
        setRandomLogos(result.data);
      }
    } catch (error) {
      console.error("Error fetching random logos:", error);
    } finally {
      setRandomLoading(false);
    }
  };

  useEffect(() => {
    // Fetch on mount, but only if not already fetched
    fetchLatestDownloads();
    fetchRandomLogos();
  }, []);

  return (
    <LogoContext.Provider value={{ 
      selectedLogo, 
      setSelectedLogo,
      latestDownloads,
      setLatestDownloads,
      randomLogos,
      setRandomLogos,
      latestLoading,
      randomLoading,
      fetchLatestDownloads,
      fetchRandomLogos
    }}>
      {children}
    </LogoContext.Provider>
  );
}

export function useLogo() {
  return useContext(LogoContext);
}