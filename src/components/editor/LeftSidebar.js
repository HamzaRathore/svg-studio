"use client";

import { useState } from "react";

export default function LeftSidebar({
  transform,
  onRotateLeft,
  onRotateRight,
  onFlipHorizontal,
  onFlipVertical,
  svgLayers,
  onToggleVisibility,
  onToggleLock,
  svgUrl,
  logoData,
  svgDom,
  selectedLayer,
  onSelectLayer,
}) {
  const [hoveredLayer, setHoveredLayer] = useState(null);
  const displayLayers = Array.isArray(svgLayers) ? svgLayers : [];

  // Try to extract a simple background color from the SVG DOM for preview
  const getBackgroundColor = (dom) => {
    try {
      if (!dom) return '#FF6B6B';
      const el = dom.querySelector('rect, circle, path');
      if (!el) return '#FF6B6B';

      // Check fill attribute first
      let fill = el.getAttribute && el.getAttribute('fill');
      if (!fill) {
        const style = el.getAttribute && el.getAttribute('style');
        if (style) {
          const m = style.match(/fill:\s*([^;]+)/);
          if (m) fill = m[1];
        }
      }

      // If fill references a gradient, try to pick a stop color
      if (fill && fill.startsWith && fill.startsWith('url(')) {
        const stop = dom.querySelector('linearGradient stop, radialGradient stop');
        if (stop) {
          fill = stop.getAttribute('stop-color') || (stop.getAttribute('style') && (stop.getAttribute('style').match(/stop-color:\s*([^;]+)/) || [])[1]);
        }
      }

      return fill || '#FF6B6B';
    } catch (e) {
      return '#FF6B6B';
    }
  };

  const bgPreviewColor = getBackgroundColor(svgDom);

  return (
    <div className="editor-panel editor-sidebar-left w-48 md:w-52 lg:w-56 xl:w-64 flex flex-col">
      {/* Transform Controls */}
      <div className="p-3 md:p-3 lg:p-4 xl:p-4 border-b border-gray-200">
        <h3 className="text-xs font-bold text-[#94A3B8] uppercase mb-3">
          Transform
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); onRotateLeft(); }}
            className="flex items-center justify-center py-2 px-2 md:py-2 md:px-3 lg:py-2.5 lg:px-4 xl:py-3 xl:px-6 border border-[#E2E8F0] rounded-2xl text-xs bg-[#F8FAFC] hover:bg-gray-50 hover:cursor-pointer"
          >
            <span className="mr-1">
              <img
                src="/assets/editor/rotateleft.svg"
                alt="-90 degrees"
                className="w-4 h-4"
              />
            </span>
            <span className="text-xs font-medium"> -90° </span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onRotateRight(); }}
            className="flex items-center justify-center py-2 px-2 md:py-2 md:px-3 lg:py-2.5 lg:px-4 xl:py-3 xl:px-6 border border-[#E2E8F0] rounded-2xl text-xs bg-[#F8FAFC] hover:bg-gray-50 hover:cursor-pointer"
          >
            <span className="mr-1">
              <img
                src="/assets/editor/rotateright.svg"
                alt="90 degrees"
                className="w-4 h-4"
              />
            </span>
            <span className="text-xs font-medium"> 90° </span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onFlipHorizontal(); }}
            className="flex items-center justify-center py-2 px-2 md:py-2 md:px-3 lg:py-2.5 lg:px-4 xl:py-3 xl:px-6 border border-[#E2E8F0] rounded-2xl text-xs bg-[#F8FAFC] hover:bg-gray-50 hover:cursor-pointer"
          >
            <span className="mr-1">
              <img
                src="/assets/editor/flipx.svg"
                alt="Flip Horizontal"
                className="w-5 h-5"
              />
            </span>
            <span className="text-xs font-medium"> Flip H </span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onFlipVertical(); }}
            className="flex items-center justify-center py-2 px-2 md:py-2 md:px-3 lg:py-2.5 lg:px-4 xl:py-3 xl:px-6 border border-[#E2E8F0] rounded-2xl text-xs bg-[#F8FAFC] hover:bg-gray-50 hover:cursor-pointer"
          >
            <span className="mr-1">
              <img
                src="/assets/editor/flipy.svg"
                alt="Flip Vertical"
                className="w-5 h-5"
              />
            </span>
            <span className="text-xs font-medium"> Flip V </span>
          </button>
        </div>
      </div>

      {/* Layers */}
      <div className="flex-1 overflow-y-auto p-3 md:p-3 lg:p-4 xl:p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold text-[#94A3B8] uppercase mb-3">
            Layers
          </h3>
          <button
            onClick={() => console.log("Add layer")}
            className=" flex items-center justify-center text-sm font-bold mb-3"
            title="Add layer"
          >
            <img src="/assets/editor/plus.svg" alt="+" className="w-2 h-2" />
          </button>
        </div>
        <div className="space-y-2">
          {displayLayers.map((layer, index) => {
            const lowerName = (layer.name || "").toLowerCase();
            const isLogomark =
              layer.id === "logomark" || lowerName.includes("logo");
            const isWordmark = lowerName.includes("word");
            const isBackground = lowerName.includes("background");

            return (
              <div
                key={layer.id}
                className={`flex items-center space-x-3 p-2 rounded-xl cursor-pointer transition-colors border border-[#E2E8F0] layer-hover ${
                  hoveredLayer === layer.id ? "bg-gray-50" : ""
                } ${selectedLayer === layer.id ? 'ring-2 ring-btn-color bg-gray-50' : ''}`}
                onMouseEnter={() => setHoveredLayer(layer.id)}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() => onSelectLayer && onSelectLayer(layer.id)}
              >
                
                <div className="flex shrink-0">
                  {isLogomark ? (
                    svgUrl ? (
                      <img
                        src={svgUrl}
                        alt="logo"
                        className="w-8 h-8 rounded-lg object-contain bg-white p-1 border border-[#E2E8F0]"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-lg bg-gray-100" />
                    )
                  ) : isWordmark ? (
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-sm font-semibold text-[#0F172A] border border-[#E2E8F0]">
                      {logoData?.name
                        ? logoData.name.charAt(0).toUpperCase()
                        : "T"}
                    </div>
                  ) : isBackground ? (
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                      <div style={{ width: 20, height: 20, borderRadius: 6, border: '1px solid #E6EEF5', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
                        <div style={{ width: 10, height: 10, borderRadius: 999, background: bgPreviewColor }} />
                      </div>
                    </div>
                  ) : (
                    <img
                      src="/assets/editor/menu.svg"
                      alt="menu"
                      className="w-6 h-6"
                    />
                  )}
                </div>

                <span className="text-sm font-semibold text-[#0F172A] flex-1">
                  {layer.name}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); onToggleVisibility(layer.id); }}
                  className="text-gray-400 text-xs"
                >
                  <img
                    src="/assets/editor/eye.svg"
                    alt="view"
                    className={`w-3.5 h-4 hover:cursor-pointer ${
                      !layer.visible ? "opacity-30" : ""
                    }`}
                  />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onToggleLock(layer.id); }}
                  className="text-gray-400 text-xs"
                >
                  <img
                    src="/assets/editor/lock.svg"
                    alt="lock"
                    className={`w-3.5 h-4 hover:cursor-pointer ${!layer.locked ? "opacity-30" : ""}`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <div className="p-3 md:p-3 lg:p-4 xl:p-4 border-t border-gray-100">
        <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
          <div>Editing as Guest</div>
        </div>
      </div>
    </div>
  );
}

