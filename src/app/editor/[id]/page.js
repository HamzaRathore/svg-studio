"use client";

import { useEffect, useState, use } from "react";
import LeftSidebar from "@/components/editor/LeftSidebar";
import PreviewCanvas from "@/components/editor/PreviewCanvas";
import RightSidebar from "@/components/editor/RightSidebar";
import { extractSVGColors } from "@/utils/svgUtils";
import { downloadAsset } from "@/utils/downloadUtils";
import { parseSvgLayers, toggleLayerLock, toggleLayerVisibilityInDom } from "@/utils/layerUtils";
import { rotateLeft, rotateRight, flipHorizontal, flipVertical, resetTransform, parseTransformString } from "@/utils/transformUtils";
import { useHistory } from "@/hooks/useHistory";
import { useLogo } from "@/contexts/LogoContext";
import TopBar from "@/components/editor/TopBar";
import { handleFileUpload, changeColor, handleLayerColorChange, toggleLayerVisibilityWrapper } from "@/utils/editorUtils";

export default function EditorPage({ params }) {
  const { id } = use(params);
  const isUploadMode = id === 'upload';
  
  const [logoData, setLogoData] = useState(null);
  const [svgContent, setSvgContent] = useState("");
  const [originalSvgContent, setOriginalSvgContent] = useState("");
  const [svgUrl, setSvgUrl] = useState("");
  const [originalSvgUrl, setOriginalSvgUrl] = useState("");
  const [svgColors, setSvgColors] = useState([]);
  const [svgLayers, setSvgLayers] = useState([]);
  const [selectedLayer, setSelectedLayer] = useState(null);
  const [scale, setScale] = useState(100);
  const [selectedFormat, setSelectedFormat] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 512, height: 512 });
  const [transform, setTransform] = useState({
    rotation: 0,
    flipX: false,
    flipY: false,
  });
  const [svgDom, setSvgDom] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);

  const { selectedLogo } = useLogo();

  // History management
  const {
    addToHistory,
    undo: handleUndo,
    reset: handleReset,
    setOriginalContent,
    historyIndex
  } = useHistory("", "");

  // Handle file upload
  const handleFileUploadWrapper = (event) => {
    handleFileUpload(
      event,
      setUploadedFile,
      setSvgContent,
      setOriginalSvgContent,
      setSvgColors,
      setSvgDom,
      setTransform,
      setSvgLayers,
      setSvgUrl,
      setOriginalSvgUrl,
      setOriginalContent,
      setLogoData
    );
  };

  // Fetch logo by ID from URL
  useEffect(() => {
    if (isUploadMode) {
      return; // Skip fetching for upload mode
    }
    
    const fetchLogoById = async () => {
      if (id) {
        try {
          const res = await fetch(`/api/alphabet/logos/${id}`);
          const data = await res.json();
          if (data.status === 'success' && data.data) {
            setLogoData(data.data);
            // Clear any previous edited SVG content when loading a new logo
            localStorage.removeItem('editorSvgContent');
            localStorage.setItem('editorLogoData', JSON.stringify(data.data));
            if (data.data.pictures && data.data.pictures.length > 0) {
              setSvgUrl(data.data.pictures[0]);
              fetchAndParseSVG(data.data.pictures[0], true); // Force fresh fetch
            }
          }
        } catch (error) {
          console.error('Error fetching logo by ID:', error);
        }
      }
    };
    fetchLogoById();
  }, [id, isUploadMode]);

  //  Load Logo Data 
  useEffect(() => {
    if (selectedLogo && !isUploadMode) {
      setLogoData(selectedLogo);
      // Save to localStorage for persistence
      localStorage.removeItem('editorSvgContent'); // Clear previous edits
      localStorage.setItem('editorLogoData', JSON.stringify(selectedLogo));
      
      if (selectedLogo.pictures && selectedLogo.pictures.length > 0) {
        setSvgUrl(selectedLogo.pictures[0]);
        fetchAndParseSVG(selectedLogo.pictures[0], true); // Force fresh fetch
      }
    }
  }, [selectedLogo]);

  // Restore from localStorage on mount
  useEffect(() => {
    if (!selectedLogo && !isUploadMode) {
      const savedLogoData = localStorage.getItem('editorLogoData');
      if (savedLogoData) {
        try {
          const parsedData = JSON.parse(savedLogoData);
          setLogoData(parsedData);
          if (parsedData.pictures && parsedData.pictures.length > 0) {
            setSvgUrl(parsedData.pictures[0]);
            fetchAndParseSVG(parsedData.pictures[0]);
          }
        } catch (error) {
          console.error("Error restoring logo data:", error);
        }
      }
    }
  }, []);

  // Fetch and Parse SVG 
  const fetchAndParseSVG = async (url, useFresh = false) => {
    try {
      let svgText;

      if (!useFresh) {
        // Check if there's a saved edited version in localStorage
        const savedSvgContent = localStorage.getItem('editorSvgContent');
        if (savedSvgContent) {
          // Use the saved edited version
          svgText = savedSvgContent;
        } else {
          // Fetch fresh from URL
          const response = await fetch(url);
          svgText = await response.text();
        }
      } else {
        // Always fetch fresh from URL
        const response = await fetch(url);
        svgText = await response.text();
      }

      setSvgContent(svgText);
      setOriginalSvgContent(svgText);
      setOriginalSvgUrl(url);
      setOriginalContent(svgText, url);

      const { colors, dom } = extractSVGColors(svgText);
      setSvgColors(colors);
      setSvgDom(dom);

      // Check if SVG has a single transformed <g> wrapper and unwrap it
      const svgEl = dom.querySelector('svg');
      if (svgEl && svgEl.children.length === 1) {
        const child = svgEl.children[0];
        if (child.tagName === 'g' && child.getAttribute('transform')) {
          const transformStr = child.getAttribute('transform');
          const parsedTransform = parseTransformString(transformStr);
          setTransform(parsedTransform); // Set the transform state

          // Move children of <g> to <svg>
          while (child.firstChild) {
            svgEl.appendChild(child.firstChild);
          }
          svgEl.removeChild(child);
        }
      }

      // Parse layers from the SVG DOM and set state; also ensure elements have IDs
      const parsedLayers = parseSvgLayers(dom);
      setSvgLayers(parsedLayers);

      // Serialize potentially-updated DOM (with injected ids) and set URL/content
      try {
        const serializer = new XMLSerializer();
        const updatedText = serializer.serializeToString(dom);
        setSvgContent(updatedText);
        const blob = new Blob([updatedText], { type: "image/svg+xml" });
        const blobUrl = URL.createObjectURL(blob);
        setSvgUrl(blobUrl);
      } catch (e) {
        const blob = new Blob([svgText], { type: "image/svg+xml" });
        const blobUrl = URL.createObjectURL(blob);
        setSvgUrl(blobUrl);
      }
    } catch (error) {
      console.error("Error fetching SVG:", error);
    }
  };

  // Change Color in SVG
  const changeColorWrapper = (colorObj, newColor) => {
    changeColor(colorObj, newColor, svgDom, setSvgContent, addToHistory, setSvgUrl, svgColors, setSvgColors, svgLayers);
  };

  // Handle layer color change from canvas clicks
  const handleLayerColorChangeWrapper = (updatedSVG) => {
    handleLayerColorChange(updatedSVG, setSvgContent, addToHistory, setSvgUrl, setSvgColors, setSvgDom);
  };
  const handleUndoWrapper = () => {
    handleUndo(setSvgContent, setSvgUrl, setSvgColors, setSvgDom, setSvgLayers);
  };

  const handleResetWrapper = () => {
    handleReset(setSvgContent, setSvgUrl, setTransform, setScale, setDimensions, setSvgColors, setSvgDom, setSvgLayers);
  };

  // Layer Operations
  const toggleLayerVisibilityWrapperFunc = (layerId) => {
    toggleLayerVisibilityWrapper(layerId, svgDom, setSvgLayers, setSvgContent, addToHistory, setSvgUrl);
  };

  const toggleLayerLockWrapper = (layerId) => {
    toggleLayerLock(layerId, svgLayers, setSvgLayers);
  };

  // Download Functionality
  const downloadAssetHandler = async () => {
    await downloadAsset(selectedFormat, svgContent, transform, dimensions, logoData, isUploadMode);
  };

  return (
    <div className="editor-shell flex flex-col h-screen">
      <TopBar/>

      <div className="flex flex-1 overflow-hidden">
      <LeftSidebar
        transform={transform}
        onRotateLeft={() => setTransform(rotateLeft(transform))}
        onRotateRight={() => setTransform(rotateRight(transform))}
        onFlipHorizontal={() => setTransform(flipHorizontal(transform))}
        onFlipVertical={() => setTransform(flipVertical(transform))}
        svgLayers={svgLayers}
        onToggleVisibility={toggleLayerVisibilityWrapperFunc}
        onToggleLock={toggleLayerLockWrapper}
        selectedLayer={selectedLayer}
        onSelectLayer={(id) => setSelectedLayer(id)}
        svgUrl={svgUrl}
        logoData={logoData}
        svgDom={svgDom}
      />

      <PreviewCanvas
        logoData={logoData}
        svgUrl={svgUrl}
        transform={transform}
        scale={scale}
        onScaleChange={setScale}
        onUndo={handleUndoWrapper}
        onReset={handleResetWrapper}
        historyIndex={historyIndex}
        onLayerColorChange={handleLayerColorChangeWrapper}
        selectedLayer={selectedLayer}
        onSelectLayer={(id) => setSelectedLayer(id)}
        isUploadMode={isUploadMode}
        onFileUpload={handleFileUploadWrapper}
        svgLayers={svgLayers}
      />

      <RightSidebar
        svgColors={svgColors}
        onChangeColor={changeColorWrapper}
        dimensions={dimensions}
        onDimensionsChange={setDimensions}
        scale={scale}
        onScaleChange={setScale}
        selectedFormat={selectedFormat}
        onFormatChange={setSelectedFormat}
        onDownload={downloadAssetHandler}
        selectedLayer={selectedLayer}
      />
      </div>
    </div>
  );
}

