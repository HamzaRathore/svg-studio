"use client";

import Link from "next/link";

export default function RightSidebar({
  svgColors,
  onChangeColor,
  dimensions,
  onDimensionsChange,
  scale,
  onScaleChange,
  selectedFormat,
  onFormatChange,
  onDownload,
}) {
  return (
    <div className="editor-panel editor-sidebar-right w-60 md:w-64 lg:w-72 xl:w-80 flex flex-col overflow-y-auto">
      {/* Appearance */}
      <div className="p-4 md:p-5 lg:p-5 xl:p-6 border-b border-gray-200">
        <h3 className="text-xs font-bold flex items-center gap-2 text-[#94A3B8] uppercase mb-6">
          <img
            src="/assets/editor/appearence.svg"
            alt="appearance"
            className="w-4 h-5"
          />
          Appearance
        </h3>

        <div className={`space-y-4 ${svgColors.length > 3 ? 'max-h-32 overflow-y-auto pr-2' : ''}`}>
          {svgColors.map((color) => (
            <div key={color.id} className="flex items-center justify-between">
              <span className="text-sm text-[#334155]">{color.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-[#94A3B8] font-mono">
                  {color.value}
                </span>
                <div
                  className="w-8 h-8 rounded-full border border-gray-200 relative overflow-hidden"
                  style={{ backgroundColor: color.value }}
                  title={`Change ${color.name}`}
                >
                  <input
                    type="color"
                    value={color.value}
                    onChange={(e) => onChangeColor(color, e.target.value)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-label={`Change ${color.name}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dimensions */}
      <div className="p-4 md:p-5 lg:p-5 xl:p-6 border-b border-gray-200">
        <h3 className="text-xs font-bold flex items-center gap-2 text-[#94A3B8] uppercase mb-4">
          <img
            src="/assets/editor/dimensions.svg"
            alt="dimensions"
            className="w-4 h-5"
          />
          Dimensions
        </h3>
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="text-xs font-bold text-[#94A3B8] uppercase mb-2 block">
              Width (px)
            </label>
            <input
              type="number"
              value={dimensions.width}
              onChange={(e) =>
                onDimensionsChange({
                  ...dimensions,
                  width: parseInt(e.target.value) || 512,
                })
              }
              className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] text-sm text-[#0F172A] font-normal focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </div>
          <div className="pb-2">
            <img src="/assets/editor/link.svg" alt="link" className="w-3.5 h-6" />
          </div>
          <div className="flex-1">
            <label className="text-xs font-bold text-[#94A3B8] uppercase mb-2 block">
              Height (px)
            </label>
            <input
              type="number"
              value={dimensions.height}
              onChange={(e) =>
                onDimensionsChange({
                  ...dimensions,
                  height: parseInt(e.target.value) || 512,
                })
              }
              className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] text-sm text-[#0F172A] font-normal focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </div>
        </div>
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs text-[#64748B]">Scale</label>
            <span className="text-xs text-gray-900 font-medium">{scale}%</span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="50"
              max="200"
              value={scale}
              onChange={(e) => onScaleChange(parseInt(e.target.value))}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-btn-color"
              style={{
                background: `linear-gradient(to right, #A3E635 0%, #A3E635 ${
                  (scale - 50) / 1.5
                }%, #E2E8F0 ${(scale - 50) / 1.5}%, #E2E8F0 100%)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Format */}
      <div className="px-4 md:px-5 lg:px-5 xl:px-6 py-4 md:py-5 lg:py-5 xl:py-4 ">
        <h3 className="text-xs font-bold flex items-center gap-2 text-[#94A3B8] uppercase mb-4">
          <img
            src="/assets/editor/download.svg"
            alt="format"
            className="w-5 h-6"
          />
          Format
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onFormatChange("SVG")}
            className={`relative p-3 rounded-2xl text-[#0F172A] text-sm font-bold transition-all hover:cursor-pointer ${
              selectedFormat === "SVG"
                ? "bg-white border border-[#A3E635]"
                : "bg-white border border-gray-200 hover:border-btn-color"
            }`}
          >
            <div className="flex flex-col items-center">
              <span>SVG</span>
              <span className="text-[10px] font-normal text-[#64748B] mt-0.5">
                Vector
              </span>
            </div>
            {selectedFormat === "SVG" && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-btn-color rounded-full border-2 border-white" />
            )}
          </button>

          <button
            onClick={() => onFormatChange("PNG")}
            className={`relative p-3 rounded-2xl text-[#0F172A] text-sm font-bold transition-all hover:cursor-pointer ${
              selectedFormat === "PNG"
                ? "bg-white border-2 border-[#A3E635]"
                : "bg-white border border-gray-200 hover:border-btn-color"
            }`}
          >
            <div className="flex flex-col items-center">
              <span>PNG</span>
              <span className="text-[10px] font-normal text-[#64748B] mt-0.5">
                Raster
              </span>
            </div>
            {selectedFormat === "PNG" && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-btn-color rounded-full border-2 border-white" />
            )}
          </button>

          <button
            onClick={() => onFormatChange("PDF")}
            className={`relative p-3 rounded-2xl text-[#0F172A] text-sm font-bold transition-all hover:cursor-pointer ${
              selectedFormat === "PDF"
                ? "bg-white border border-[#A3E635]"
                : "bg-white border border-gray-200 hover:border-btn-color"
            }`}
          >
            <div className="flex flex-col items-center">
              <span>PDF</span>
              <span className="text-[10px] font-normal text-[#64748B] mt-0.5">
                Print
              </span>
            </div>
            {/* <img
              src="/assets/editor/lock.svg"
              alt="locked"
              className="absolute top-2 right-2 w-3 h-3 opacity-40"
            /> */}
            {selectedFormat === "PDF" && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-btn-color rounded-full border-2 border-white" />
            )}
          </button>
        </div>
      </div>

      {/* Download Button */}
      <div className="px-4 md:px-5 lg:px-5 xl:px-6">
        <button
          onClick={onDownload}
          className="w-full bg-btn-color btn-primary:hover text-[#0F172A] py-3 md:py-3.5 lg:py-3.5 xl:py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-sm transition-colors hover:cursor-pointer"
        >
          <img
            src="/assets/editor/download2.svg"
            alt="download"
            className="w-7 h-7"
          />
          <span>Download Asset</span>
        </button>
        <p className="text-xs text-[#94A3B8] text-center mt-4">
          By downloading, you agree to our{" "}
          <span className="text-blue-500 underline cursor-pointer">
           <Link href="/terms">Terms of Use</Link>
          </span>
          .
        </p>
      </div>
    </div>
  );
}

