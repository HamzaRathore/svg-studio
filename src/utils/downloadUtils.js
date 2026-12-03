import { toast } from "react-toastify";
import { applyTransformationsToSVG } from './svgUtils';
import { jsPDF } from 'jspdf';
import svg2pdf from 'svg2pdf.js';

//  Download SVG asset with transformations applied
export const downloadSVG = (svgContent, transform, dimensions, logoData) => {
  const transformedSVG = applyTransformationsToSVG(svgContent, transform, dimensions);
  const blob = new Blob([transformedSVG], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${logoData?.name || "logo"}.svg`;
  a.click();
  URL.revokeObjectURL(url);
};

export const downloadPNG = (svgContent, transform, dimensions, logoData) => {
  const canvas = document.createElement("canvas");
  canvas.width = dimensions.width;
  canvas.height = dimensions.height;
  const ctx = canvas.getContext("2d");

  // Apply transformations and dimensions to SVG before converting to PNG
  const transformedSVG = applyTransformationsToSVG(svgContent, transform, dimensions);

  const img = document.createElement('img');
  const svgBlob = new Blob([transformedSVG], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(svgBlob);

  img.onload = () => {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Convert to PNG and download
    canvas.toBlob((blob) => {
      const pngUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = `${logoData?.name || "logo"}.png`;
      a.click();
      URL.revokeObjectURL(pngUrl);
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  img.onerror = () => {
    console.error("Error loading SVG for PNG conversion");
    toast.error("Could not convert this SVG to PNG. Please try again.", { toastId: "png-export-error" });
    URL.revokeObjectURL(url);
  };

  img.src = url;
};

export const downloadPDF = async (svgContent, transform, dimensions, logoData) => {
  try {
    // Apply transformations and dimensions to SVG before converting to PDF
    const transformedSVG = applyTransformationsToSVG(svgContent, transform, dimensions);

    const parser = new DOMParser();
    const doc = parser.parseFromString(transformedSVG, "image/svg+xml");
    const svgEl = doc.documentElement;

    // Create PDF with same pixel dimensions
    const pdf = new jsPDF({ unit: "px", format: [dimensions.width, dimensions.height] });

    // Render SVG into PDF
    await svg2pdf(svgEl, pdf, { x: 0, y: 0, width: dimensions.width, height: dimensions.height });
    pdf.save(`${logoData?.name || "logo"}.pdf`);
  } catch (err) {
    console.error("PDF export error:", err);
    toast.error("Could not create the PDF. Try exporting as SVG instead.", { toastId: "pdf-export-error" });
  }
};


//   Main download function that handles all formats

export const downloadAsset = async (selectedFormat, svgContent, transform, dimensions, logoData, isUploadMode) => {
  if (!selectedFormat) {
    toast.warning("Choose a format before downloading your artwork.", { toastId: "export-format-required" });
    return;
  }

  // Increment download count first
  if (logoData?._id && !isUploadMode) {
    try {
      await fetch(`/api/alphabet/increment-download/${logoData._id}`, {
        method: "PATCH",
      });
    //   console.log("Download count incremented for:", logoData.name);
    } catch (error) {
      console.error("Error incrementing download count:", error);
    }
  }

  // Then download the file
  if (selectedFormat === "SVG" && svgContent) {
    downloadSVG(svgContent, transform, dimensions, logoData);
  } else if (selectedFormat === "PNG") {
    downloadPNG(svgContent, transform, dimensions, logoData);
  } else if (selectedFormat === "PDF") {
    await downloadPDF(svgContent, transform, dimensions, logoData);
  }
};
