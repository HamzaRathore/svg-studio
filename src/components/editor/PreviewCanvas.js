"use client";

import { getTransformStyle, getElementData, changeSVGElementColor, normalizeColor } from "@/utils/svgUtils";
import { useState, useEffect, useRef } from "react";

export default function PreviewCanvas({
  logoData,
  svgUrl,
  transform,
  scale,
  onScaleChange,
  onUndo,
  onReset,
  historyIndex,
  onLayerColorChange,
  isUploadMode = false,
  onFileUpload,
  selectedLayer,
  onSelectLayer,
  svgLayers,
}) {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [colorPickerPosition, setColorPickerPosition] = useState({ x: 0, y: 0 });
  const [selectedElementData, setSelectedElementData] = useState(null);
  const [currentColor, setCurrentColor] = useState("#000000");
  const [inlineSvg, setInlineSvg] = useState(null);
  const svgContainerRef = useRef(null);

  // Fetch and parse SVG to inline
  useEffect(() => {
    if (svgUrl) {
      fetch(svgUrl)
        .then(res => res.text())
        .then(svgText => {
          setInlineSvg(svgText);
          setSelectedElementData(null);
          setShowColorPicker(false);
        })
        .catch(err => console.error("Error loading SVG:", err));
    }
  }, [svgUrl]);

  // Add click handlers to SVG elements
  useEffect(() => {
    if (!svgContainerRef.current) return;

    // Use setTimeout to ensure DOM is fully rendered
    let cleanupHandlers = () => {};
    const timeoutId = setTimeout(() => {
      const svgElement = svgContainerRef.current?.querySelector("svg");
      if (!svgElement) return;

      // Make sure SVG itself is clickable
      svgElement.style.pointerEvents = "auto";

      const interactiveElements = svgElement.querySelectorAll(
        "path, circle, rect, ellipse, polygon, polyline, line, text"
      );

      const handleElementClick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        const element = e.target;
        const elementData = getElementData(element, svgContainerRef.current);

        // Find the parent layer
        let parentLayer = element;
        while (parentLayer && parentLayer.parentElement && parentLayer.parentElement.tagName.toLowerCase() === 'g') {
          parentLayer = parentLayer.parentElement;
        }
        while (parentLayer && parentLayer.parentElement && parentLayer.parentElement.tagName.toLowerCase() !== 'svg') {
          parentLayer = parentLayer.parentElement;
        }
        
        // Check if layer is locked
        const layerId = parentLayer?.id;
        const layer = svgLayers?.find(l => l.id === layerId);
        if (layer && layer.locked) {
          return; // Don't show color picker for locked layers
        }

        // Read the visible fill first, including inline styles and stylesheet rules.
        const computed = window.getComputedStyle(element);
        const fillValue = computed.fill || element.style?.getPropertyValue("fill") || element.getAttribute("fill");
        const strokeValue = computed.stroke || element.style?.getPropertyValue("stroke") || element.getAttribute("stroke");
        const fillColor = normalizeColor(fillValue);
        const strokeColor = normalizeColor(strokeValue);
        const hasDeclaredFill = (element.hasAttribute("fill") || element.style?.getPropertyValue("fill")) && fillValue !== "none";
        const hasDeclaredStroke = (element.hasAttribute("stroke") || element.style?.getPropertyValue("stroke")) && strokeValue !== "none";
        const property = hasDeclaredFill || (fillColor && fillColor !== "#000000") || !hasDeclaredStroke ? "fill" : "stroke";
        const color = property === "fill" ? (fillColor || strokeColor || "#000000") : (strokeColor || fillColor || "#000000");

        elementData.property = property;
        setSelectedElementData(elementData);
        setCurrentColor(color);

        // Select this layer in the sidebar if it has an id
        if (parentLayer && parentLayer.id && onSelectLayer) {
          onSelectLayer(parentLayer.id);
        }

        // Position color picker near the clicked element
        const rect = element.getBoundingClientRect();
        setColorPickerPosition({
          x: rect.left + rect.width / 2,
          y: rect.top
        });
        setShowColorPicker(true);
      };

      // Highlight selected layer if provided
      const highlightSelectedLayer = () => {
        // remove previous outlines
        svgElement.querySelectorAll('[data-copilot-highlight="true"]').forEach((el) => {
          el.removeAttribute('data-copilot-highlight');
          el.style.outline = '';
        });

        if (!selectedLayer) return;
        let target = null;
        try {
          target = svgElement.querySelector(`#${CSS.escape(selectedLayer)}`);
        } catch (err) {
        }
        if (target) {
          target.setAttribute('data-copilot-highlight', 'true');
          target.style.outline = '2px solid #7058E8';
        }
      };
      
      // Attach listeners and keep their cleanup outside the timeout callback.
      interactiveElements.forEach((el) => {
        el.style.cursor = "pointer";
        el.style.pointerEvents = "auto";
        el.addEventListener("click", handleElementClick, true);
      });
      cleanupHandlers = () => {
        interactiveElements.forEach((el) => {
          el.removeEventListener("click", handleElementClick, true);
        });
      };
      highlightSelectedLayer();
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      cleanupHandlers();
    };
  }, [svgUrl, transform, selectedLayer, showColorPicker, onSelectLayer, svgLayers]);// Watch for selectedLayer changes to update highlight
  useEffect(() => {
    if (!svgContainerRef.current) return;
    const svgElement = svgContainerRef.current.querySelector('svg');
    if (!svgElement) return;

    svgElement.style.pointerEvents = "auto";
    const interactiveElements = svgElement.querySelectorAll(
      "path, circle, rect, ellipse, polygon, polyline, line, text"
    );
    interactiveElements.forEach((el) => {
      el.style.pointerEvents = "auto";
      el.style.cursor = "pointer";
    });

    // remove previous outlines
    svgElement.querySelectorAll('[data-copilot-highlight="true"]').forEach((el) => {
      el.removeAttribute('data-copilot-highlight');
      el.style.outline = '';
    });

    if (!selectedLayer) return;
    let target = null;
    try {
      target = svgElement.querySelector(`#${CSS.escape(selectedLayer)}`);
    } catch (err) {
    }
    if (target) {
      target.setAttribute('data-copilot-highlight', 'true');
      target.style.outline = '2px solid #7058E8';
    }
  }, [selectedLayer, transform, showColorPicker]);

  const handleColorChange = (newColor) => {
    if (!selectedElementData || !onLayerColorChange || !inlineSvg) return;

    // Check if the selected layer is locked
    const layer = svgLayers?.find(l => l.id === selectedLayer);
    if (layer && layer.locked) {
      // Don't change color if layer is locked
      setShowColorPicker(false);
      setSelectedElementData(null);
      return;
    }

    // to change element color
    const updatedSVG = changeSVGElementColor(inlineSvg, selectedElementData.index, newColor, selectedElementData.property);

    // Update inlineSvg to trigger re-render
    setInlineSvg(updatedSVG);

    // Close color picker after change
    setShowColorPicker(false);
    setSelectedElementData(null);

    // Notify parent
    onLayerColorChange(updatedSVG);

    setCurrentColor(newColor);
  };

  const handleCloseColorPicker = () => {
    setShowColorPicker(false);
    setSelectedElementData(null);
    
    // Re-enable SVG pointer events immediately
    setTimeout(() => {
      if (svgContainerRef.current) {
        const svgElement = svgContainerRef.current.querySelector('svg');
        if (svgElement) {
          svgElement.style.pointerEvents = 'auto';
          const interactiveElements = svgElement.querySelectorAll(
            'path, circle, rect, ellipse, polygon, polyline, line, text'
          );
          interactiveElements.forEach((el) => {
            el.style.pointerEvents = 'auto';
            el.style.cursor = 'pointer';
          });
        }
      }
    }, 10);
  };
  return (
    <div className="editor-main flex-1 flex flex-col">
      {/* Top Bar */}
      <div className="editor-mainbar h-14 border-b flex items-center justify-between px-3 md:px-4 lg:px-5 xl:px-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-lg font-bold text-[#0F172A]">
            {logoData?.name || "Logo"}
          </h1>
          <span className="text-sm text-[#94A3B8]">(.SVG)</span>
          <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#15803D] text-xs rounded-lg font-bold">
            Verified
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={onUndo}
            disabled={historyIndex <= 0}
            className="text-sm flex justify-center items-center text-[#475569] disabled:opacity-40 disabled:cursor-not-allowed hover:cursor-pointer"
          >
            <span className="text-sm px-1">
              <img
                src="/assets/editor/undo.svg"
                alt="undo"
                className="w-6 h-6"
              />
            </span>{" "}
            <span className="font-medium text-sm">Undo</span>
          </button>
          <button
            onClick={onReset}
            className="text-sm flex justify-center items-center text-[#475569] hover:cursor-pointer"
          >
            <span className="text-sm px-1">
              <img
                src="/assets/editor/reset.svg"
                alt="reset"
                className="w-6 h-6"
              />
            </span>{" "}
            <span className="font-medium text-sm">Reset</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div
        className="editor-canvas flex-1 flex items-center justify-center relative overflow-hidden"
      >
        {/* Upload UI when in upload mode without SVG */}
        {isUploadMode && !svgUrl && (
          <div className="editor-empty-state absolute inset-0 z-30 flex items-center justify-center">
            <div className="editor-upload-card text-center p-8 max-w-md">
              <div className="mb-6">
                <svg className="w-24 h-24 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p className="editor-eyebrow">YOUR CANVAS IS READY</p><h2 className="text-2xl font-bold text-gray-800 mb-3">Start with an SVG</h2>
              <p className="text-gray-600 mb-6">Bring in a vector and make it yours. Colors, layers and exports are all in one place.</p>
              <label className="cursor-pointer inline-flex items-center px-6 py-3 bg-btn-color hover:bg-[#92d629] text-black font-bold rounded-lg transition-colors">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Choose SVG File
                <input
                  type="file"
                  accept=".svg,image/svg+xml"
                  onChange={onFileUpload}
                  className="hidden"
                />
              </label>
              <p className="text-xs text-gray-500 mt-4">Supported format: SVG only</p>
            </div>
          </div>
        )}

        {/* <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 lg:p-10 xl:p-12"> */}
          <div
            key={svgUrl}
            ref={svgContainerRef}
            className="flex items-center justify-center"
            style={{
              transform: `scale(${scale / 100}) ${getTransformStyle(transform).transform || ''}`,
              width: "320px",
              height: "320px",
              pointerEvents: "auto",
              userSelect: "none",
            }}
            onClick={(e) => {
              // Prevent any parent click handlers from interfering
              e.stopPropagation();
            }}
            dangerouslySetInnerHTML={inlineSvg ? { __html: inlineSvg } : undefined}
          >
          </div>
        {/* </div> */}

        {/* Zoom Controls */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-full shadow-lg px-4 py-2 flex items-center space-x-3">
          <button
            onClick={() => onScaleChange(Math.max(50, scale - 10))}
            className="text-gray-600 hover:text-gray-900"
          >
            <img src="/assets/editor/minus.svg" alt="-" className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium text-[#64748B]">{scale}%</span>
          <button
            onClick={() => onScaleChange(Math.min(200, scale + 10))}
            className="text-gray-600 hover:text-gray-900"
          >
            <img src="/assets/editor/plus.svg" alt="+" className="w-4 h-4" />
          </button>
        </div>

        {/* Upload New SVG Button */}
        {isUploadMode && svgUrl && (
          <div className="absolute top-6 right-6">
            <label className="cursor-pointer inline-flex items-center px-4 py-2 bg-btn-color hover:bg-[#92d629] text-black font-bold rounded-lg transition-colors text-sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Upload New
              <input
                type="file"
                accept=".svg,image/svg+xml"
                onChange={onFileUpload}
                className="hidden"
              />
            </label>
          </div>
        )}
      </div>

      {/* Color Picker */}
      {showColorPicker && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={handleCloseColorPicker}
          />
          
          {/* Color Picker Popup */}
          <div
            className="fixed z-50 bg-white rounded-lg shadow-2xl border border-gray-200 p-5"
            style={{
              top: `${colorPickerPosition.y - 80}px`,
              left: `${colorPickerPosition.x}px`,
              transform: "translateX(-50%)",
              minWidth: "220px"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[#334155]">Layer Color</h3>
              <button 
                onClick={handleCloseColorPicker}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none w-6 h-6 flex items-center justify-center"
              >
                ×
              </button>
            </div>

            {/* Color Picker - Same style as RightSidebar */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#334155]">Color</span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-[#94A3B8] font-mono">
                  {currentColor}
                </span>
                <div
                  className="w-8 h-8 rounded-full border border-gray-200 relative overflow-hidden"
                  style={{ backgroundColor: currentColor }}
                  title="Change layer color"
                >
                  <input
                    type="color"
                    value={currentColor}
                    onChange={(e) => handleColorChange(e.target.value)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-label="Change layer color"
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}






