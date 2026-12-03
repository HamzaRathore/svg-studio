"use client";

import { useState } from "react";
import LeftSidebar from "@/components/editor/LeftSidebar";
import PreviewCanvas from "@/components/editor/PreviewCanvas";
import RightSidebar from "@/components/editor/RightSidebar";
import TopBar from "@/components/editor/TopBar";
import { downloadAsset } from "@/utils/downloadUtils";
import { toggleLayerLock } from "@/utils/layerUtils";
import { rotateLeft, rotateRight, flipHorizontal, flipVertical } from "@/utils/transformUtils";
import { useHistory } from "@/hooks/useHistory";
import { handleFileUpload, changeColor, handleLayerColorChange, toggleLayerVisibilityWrapper } from "@/utils/editorUtils";

export default function EditorLandingPage() {
  const isUploadMode = true; 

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

  // Layer management functions
  const toggleLayerVisibilityWrapperFunc = (layerId) => {
    toggleLayerVisibilityWrapper(layerId, svgDom, setSvgLayers, setSvgContent, addToHistory, setSvgUrl);
  };

  const toggleLayerLockWrapper = (layerId) => {
    toggleLayerLock(layerId, svgLayers, setSvgLayers);
  };

 const handleUndoWrapper = () => {
    handleUndo(setSvgContent, setSvgUrl, setSvgColors, setSvgDom, setSvgLayers);
  };

 const handleResetWrapper = () => {
    handleReset(setSvgContent, setSvgUrl, setTransform, setScale, setDimensions, setSvgColors, setSvgDom, setSvgLayers);
  };

  const handleLayerColorChangeWrapper = (updatedSVG) => {
    handleLayerColorChange(updatedSVG, setSvgContent, addToHistory, setSvgUrl, setSvgColors, setSvgDom);
  };

  const changeColorWrapper = (colorObj, newColor) => {
    changeColor(colorObj, newColor, svgDom, setSvgContent, addToHistory, setSvgUrl, svgColors, setSvgColors, svgLayers);
  };

  const downloadAssetHandler = async () => {
    await downloadAsset(selectedFormat, svgContent, transform, dimensions, logoData, isUploadMode);
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <TopBar hideBackButton={true}/>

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


