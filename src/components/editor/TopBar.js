"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function TopBar({ hideBackButton = false }) {
  const router = useRouter();
  const pathname = usePathname();
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    if (!helpOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setHelpOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [helpOpen]);
  
  // Hide back button if explicitly requested OR if we're on root path (EditorLandingPage)
  const shouldHideBackButton = hideBackButton || pathname === '/';

  return (
    <header className="editor-header flex items-center justify-between px-6 py-1 border-b">
      <div className="flex items-center">
        {!shouldHideBackButton && (
          <button
            onClick={() => router.back()}
            aria-label="Go back"
            className="mr-4 p-2 rounded-md hover:bg-gray-100 hover:cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-[#0F172A]">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

           <Link href="/" aria-label="SVG Studio" className="viora-brand flex items-center">
            <span className="viora-mark">
              <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 3.5 32.5 12v12L18 32.5 3.5 24V12L18 3.5Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="m12 21 4-7 4 7m-6.5-3h5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/></svg>
            </span>
            <span className="viora-wordmark">SVG Studio</span>
          </Link>
        <div className="h-6 w-px bg-gray-200 mx-6" />
        <div className="text-sm font-medium text-[#64748B]">Vector Editor</div>
      </div>

      <div className="flex items-center space-x-3">
        <button
          type="button"
          onClick={() => setHelpOpen(true)}
          aria-label="Open SVG Studio guide"
          aria-expanded={helpOpen}
          className="editor-help-button py-2 rounded-full hover:cursor-pointer"
        >
          <img src="/assets/editor/help.svg" alt="" className="w-5 h-5" />
        </button>
        <div className="h-6 w-px bg-gray-200 " />
        <div className="w-8 h-8 bg-linear-to-r from-[#3B82F6] to-[#A855F7] rounded-full flex items-center justify-center text-white text-xs font-semibold">
          VE
        </div>
      </div>
      {helpOpen && (
        <div className="studio-help-backdrop" onMouseDown={() => setHelpOpen(false)}>
          <section
            className="studio-help-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="studio-help-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="studio-help-topline">
              <span className="studio-help-icon" aria-hidden="true">?</span>
              <button type="button" onClick={() => setHelpOpen(false)} aria-label="Close guide" className="studio-help-close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></button>
            </div>
            <p className="studio-help-eyebrow">QUICK GUIDE</p>
            <h2 id="studio-help-title">Make your SVG yours</h2>
            <p className="studio-help-intro">A few quick steps to get around the studio.</p>
            <div className="studio-help-steps">
              <article><span>01</span><div><h3>Bring in a vector</h3><p>Choose an SVG file to load it onto your canvas.</p></div></article>
              <article><span>02</span><div><h3>Pick a part</h3><p>Click a shape on the artwork to select it and edit its color.</p></div></article>
              <article><span>03</span><div><h3>Fine-tune the artwork</h3><p>Use Layers to hide or lock parts, and Transform to rotate or flip.</p></div></article>
              <article><span>04</span><div><h3>Set size and export</h3><p>Choose dimensions and an SVG, PNG, or PDF download format.</p></div></article>
            </div>
            <div className="studio-help-tip"><span>TIP</span> Click a color swatch in Appearance to recolor every matching shape.</div>
            <button type="button" onClick={() => setHelpOpen(false)} className="studio-help-done">Got it</button>
          </section>
        </div>
      )}    </header>
  );
}






