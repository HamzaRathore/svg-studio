import { toast } from "react-toastify";
import { extractSVGColors } from "@/utils/svgUtils";
import { parseSvgLayers, toggleLayerVisibilityInDom } from "@/utils/layerUtils";
import { parseTransformString } from "@/utils/transformUtils";

export const handleFileUpload = (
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
) => {
  const file = event.target.files[0];
  if (file && file.type === 'image/svg+xml') {
    setUploadedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      const svgText = e.target.result;
      setSvgContent(svgText);
      setOriginalSvgContent(svgText);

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

      // Parse layers and ensure elements have IDs
      const parsedLayers = parseSvgLayers(dom);
      setSvgLayers(parsedLayers);

      // If parse mutated DOM (added ids), serialize back and use that as source
      try {
        const serializer = new XMLSerializer();
        const updatedText = serializer.serializeToString(dom);
        setSvgContent(updatedText);
        const blob = new Blob([updatedText], { type: "image/svg+xml" });
        const blobUrl = URL.createObjectURL(blob);
        setSvgUrl(blobUrl);
        setOriginalSvgUrl(blobUrl);
        setOriginalContent(updatedText, blobUrl);
      } catch (e) {
        const blob = new Blob([svgText], { type: "image/svg+xml" });
        const blobUrl = URL.createObjectURL(blob);
        setSvgUrl(blobUrl);
        setOriginalSvgUrl(blobUrl);
        setOriginalContent(svgText, blobUrl);
      }

      setLogoData({ name: file.name.replace('.svg', ''), _id: 'upload' });
    };
    reader.readAsText(file);
  } else {
    toast.error("Please choose a valid SVG file.", { toastId: "svg-upload-invalid" });
  }
};

export const changeColor = (
  colorObj,
  newColor,
  svgDom,
  setSvgContent,
  addToHistory,
  setSvgUrl,
  svgColors,
  setSvgColors,
  svgLayers
) => {
  if (!svgDom) return;

  const oldColor = colorObj.value;

  // Update all elements with this color
  if (colorObj.elements && colorObj.elements.length > 0) {
    colorObj.elements.forEach(({ element, property }) => {
      // Check if the element is in a locked layer
      let isLocked = false;
      let current = element;
      while (current && current !== svgDom) {
        const layerId = current.id;
        const layer = svgLayers.find(l => l.id === layerId);
        if (layer && layer.locked) {
          isLocked = true;
          break;
        }
        current = current.parentElement;
      }
      if (isLocked) return; // Skip locked elements

      if (property === "fill") {
        element.style.setProperty("fill", newColor, "important");
        element.setAttribute("fill", newColor);
      } else if (property === "stroke") {
        element.style.setProperty("stroke", newColor, "important");
        element.setAttribute("stroke", newColor);
      }
    });
  }

  // Serialize updated SVG
  const serializer = new XMLSerializer();
  const updatedSVG = serializer.serializeToString(svgDom);
  setSvgContent(updatedSVG);

  // Save to history
  addToHistory(updatedSVG);

  // Update the SVG URL with modified content
  const blob = new Blob([updatedSVG], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  setSvgUrl(url);

  // Update color list
  const updatedColors = svgColors.map((c) =>
    c.value === oldColor ? { ...c, value: newColor.toUpperCase() } : c
  );
  setSvgColors(updatedColors);

  // Save SVG state to localStorage
  localStorage.setItem('editorSvgContent', updatedSVG);
};

export const handleLayerColorChange = (
  updatedSVG,
  setSvgContent,
  addToHistory,
  setSvgUrl,
  setSvgColors,
  setSvgDom
) => {
  setSvgContent(updatedSVG);

  // Save to history
  addToHistory(updatedSVG);

  // Update the SVG URL with modified content
  const blob = new Blob([updatedSVG], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  setSvgUrl(url);

  // Re-extract colors from updated SVG
  const { colors, dom } = extractSVGColors(updatedSVG);
  setSvgColors(colors);
  setSvgDom(dom);

  // Save SVG state to localStorage
  localStorage.setItem('editorSvgContent', updatedSVG);
};

export const toggleLayerVisibilityWrapper = (
  layerId,
  svgDom,
  setSvgLayers,
  setSvgContent,
  addToHistory,
  setSvgUrl
) => {
  if (!svgDom) return;

  const result = toggleLayerVisibilityInDom(svgDom, layerId);
  if (!result) return;

  const { updatedSVG, visible } = result;

  // Update layers UI state
  setSvgLayers((prev) =>
    prev.map((l) =>
      l.id === layerId ? { ...l, visible } : l
    )
  );

  // Update content
  setSvgContent(updatedSVG);
  addToHistory(updatedSVG);

  // Update URL
  const blob = new Blob([updatedSVG], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  setSvgUrl(url);

  // Persist
  localStorage.setItem("editorSvgContent", updatedSVG);
};

