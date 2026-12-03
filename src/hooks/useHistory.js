import { useState, useCallback } from 'react';
import { extractSVGColors } from '../utils/svgUtils';
import { parseSvgLayers } from '../utils/layerUtils';

export const useHistory = (initialSvgContent, initialSvgUrl) => {
  const [history, setHistory] = useState([initialSvgContent]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [originalSvgContent, setOriginalSvgContent] = useState(initialSvgContent);
  const [originalSvgUrl, setOriginalSvgUrl] = useState(initialSvgUrl);

  const addToHistory = useCallback((newSvgContent) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newSvgContent);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  const undo = useCallback((setSvgContent, setSvgUrl, setSvgColors, setSvgDom, setSvgLayers) => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const previousSVG = history[newIndex];
      setHistoryIndex(newIndex);
      setSvgContent(previousSVG);

      // Update SVG URL
      const blob = new Blob([previousSVG], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      setSvgUrl(url);

      // Re-extract colors and layers from the previous state
      const { colors, dom } = extractSVGColors(previousSVG);
      setSvgColors(colors);
      setSvgDom(dom);

      // Re-parse layers from the restored DOM
      const parsedLayers = parseSvgLayers(dom);
      setSvgLayers(parsedLayers);
    }
  }, [history, historyIndex]);

  const reset = useCallback((setSvgContent, setSvgUrl, setTransform, setScale, setDimensions, setSvgColors, setSvgDom, setSvgLayers) => {
    if (originalSvgContent) {
      setSvgContent(originalSvgContent);
      setSvgUrl(originalSvgUrl);
      setTransform({ rotation: 0, flipX: false, flipY: false });
      setScale(100);
      setDimensions({ width: 512, height: 512 });

      // Reset history
      setHistory([originalSvgContent]);
      setHistoryIndex(0);

      // Re-extract colors and layers from original
      const { colors, dom } = extractSVGColors(originalSvgContent);
      setSvgColors(colors);
      setSvgDom(dom);

      // Re-parse layers from the original DOM
      const parsedLayers = parseSvgLayers(dom);
      setSvgLayers(parsedLayers);

      // Clear saved SVG from localStorage
      localStorage.removeItem('editorSvgContent');
    }
  }, [originalSvgContent, originalSvgUrl]);

  const setOriginalContent = useCallback((content, url) => {
    setOriginalSvgContent(content);
    setOriginalSvgUrl(url);
    setHistory([content]);
    setHistoryIndex(0);
  }, []);

  return {
    history,
    historyIndex,
    addToHistory,
    undo,
    reset,
    setOriginalContent,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
  };
};