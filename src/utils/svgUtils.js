
//  Normalize color to hex format
export const normalizeColor = (color) => {
  if (!color || color === "none" || color === "transparent") return null;

  color = color.trim();

  if (color.startsWith("var(") || color === "currentColor" || color === "inherit") return null;

  // Already hex
  if (color.startsWith("#")) {
    // Convert 3-digit to 6-digit hex
    if (color.length === 4) {
      return (
        "#" + color[1] + color[1] + color[2] + color[2] + color[3] + color[3]
      );
    }
    return color.toUpperCase();
  }

  // RGB/A format - accept rgb(...) and rgba(...)
  const rgbMatch = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9\.]+))?\s*\)/);
  if (rgbMatch) {
    const r = parseInt(rgbMatch[1]).toString(16).padStart(2, "0");
    const g = parseInt(rgbMatch[2]).toString(16).padStart(2, "0");
    const b = parseInt(rgbMatch[3]).toString(16).padStart(2, "0");
    return `#${r}${g}${b}`.toUpperCase();
  }

  // Named colors - convert common ones
  const namedColors = {
    black: "#000000",
    white: "#FFFFFF",
    red: "#FF0000",
    green: "#008000",
    blue: "#0000FF",
    yellow: "#FFFF00",
    cyan: "#00FFFF",
    magenta: "#FF00FF",
  };

  return namedColors[color.toLowerCase()] || null;
};

// Get color name based on index
export const getColorName = (index) => {
  const names = [
    "Primary",
    "Secondary",
    "Accent",
    "Highlight",
    "Shadow",
    "Border",
    "Background",
    "Foreground",
  ];
  return index < names.length ? names[index] : `Color ${index + 1}`;
};

// Extract colors from SVG text
export const extractSVGColors = (svgText) => {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgText, "image/svg+xml");

    const colorMap = new Map();
    const allElements = doc.querySelectorAll("*");

    // Parse any <style> rules inside the SVG for class-based fills/strokes
    const classStyleMap = new Map();
    const styleEls = doc.querySelectorAll("style");
    styleEls.forEach((styleEl) => {
      const css = styleEl.textContent || "";
      const ruleRegex = /([.#]?[a-zA-Z0-9_\-]+)\s*\{([^}]+)\}/g;
      let m;
      while ((m = ruleRegex.exec(css))) {
        const selector = m[1].trim();
        const decls = m[2];
        const fillMatch = decls.match(/fill:\s*([^;]+)/);
        const strokeMatch = decls.match(/stroke:\s*([^;]+)/);
        const key = selector.replace(/^[.#]/, "");
        if (fillMatch) {
          classStyleMap.set(key + "__fill", fillMatch[1].trim());
        }
        if (strokeMatch) {
          classStyleMap.set(key + "__stroke", strokeMatch[1].trim());
        }
      }
    });

    allElements.forEach((el) => {
      // Check fill attribute
      const fill = el.getAttribute("fill");
      if (fill && fill !== "none" && fill !== "transparent") {
        const normalizedColor = normalizeColor(fill);
        if (normalizedColor && !colorMap.has(normalizedColor)) {
          colorMap.set(normalizedColor, {
            color: normalizedColor,
            elements: [],
          });
        }
        if (normalizedColor) {
          colorMap
            .get(normalizedColor)
            .elements.push({ element: el, property: "fill" });
        }
      }

      // Check stroke attribute
      const stroke = el.getAttribute("stroke");
      if (stroke && stroke !== "none" && stroke !== "transparent") {
        const normalizedColor = normalizeColor(stroke);
        if (normalizedColor && !colorMap.has(normalizedColor)) {
          colorMap.set(normalizedColor, {
            color: normalizedColor,
            elements: [],
          });
        }
        if (normalizedColor) {
          colorMap
            .get(normalizedColor)
            .elements.push({ element: el, property: "stroke" });
        }
      }

      // Check style attribute
      const style = el.getAttribute("style");
      if (style) {
        const fillMatch = style.match(/fill:\s*([^;]+)/);
        const strokeMatch = style.match(/stroke:\s*([^;]+)/);

        if (
          fillMatch &&
          fillMatch[1] !== "none" &&
          fillMatch[1] !== "transparent"
        ) {
          const normalizedColor = normalizeColor(fillMatch[1]);
          if (normalizedColor && !colorMap.has(normalizedColor)) {
            colorMap.set(normalizedColor, {
              color: normalizedColor,
              elements: [],
            });
          }
          if (normalizedColor) {
            colorMap
              .get(normalizedColor)
              .elements.push({ element: el, property: "fill" });
          }
        }

        if (
          strokeMatch &&
          strokeMatch[1] !== "none" &&
          strokeMatch[1] !== "transparent"
        ) {
          const normalizedColor = normalizeColor(strokeMatch[1]);
          if (normalizedColor && !colorMap.has(normalizedColor)) {
            colorMap.set(normalizedColor, {
              color: normalizedColor,
              elements: [],
            });
          }
          if (normalizedColor) {
            colorMap
              .get(normalizedColor)
              .elements.push({ element: el, property: "stroke" });
          }
        }
      }

      // Check class-based rules from <style>
      const classAttr = el.getAttribute("class");
      if (classAttr) {
        const classNames = classAttr.split(/\s+/).filter(Boolean);
        classNames.forEach((cn) => {
          const classFill = classStyleMap.get(cn + "__fill");
          const classStroke = classStyleMap.get(cn + "__stroke");
          if (classFill && classFill !== "none" && classFill !== "transparent") {
            const normalizedColor = normalizeColor(classFill);
            if (normalizedColor && !colorMap.has(normalizedColor)) {
              colorMap.set(normalizedColor, {
                color: normalizedColor,
                elements: [],
              });
            }
            if (normalizedColor) {
              colorMap
                .get(normalizedColor)
                .elements.push({ element: el, property: "fill" });
            }
          }
          if (classStroke && classStroke !== "none" && classStroke !== "transparent") {
            const normalizedColor = normalizeColor(classStroke);
            if (normalizedColor && !colorMap.has(normalizedColor)) {
              colorMap.set(normalizedColor, {
                color: normalizedColor,
                elements: [],
              });
            }
            if (normalizedColor) {
              colorMap
                .get(normalizedColor)
                .elements.push({ element: el, property: "stroke" });
            }
          }
        });
      }

      const elFill = el.getAttribute("fill");
      if (elFill && elFill.startsWith("url(")) {
        const idMatch = elFill.match(/url\(#([^\)]+)\)/);
        if (idMatch) {
          const grad = doc.getElementById(idMatch[1]);
          if (grad) {
            const stops = grad.querySelectorAll("stop");
            stops.forEach((stop) => {
              const stopColor = stop.getAttribute("stop-color") || (stop.getAttribute("style") && (stop.getAttribute("style").match(/stop-color:\s*([^;]+)/) || [])[1]);
              if (stopColor) {
                const normalizedColor = normalizeColor(stopColor);
                if (normalizedColor && !colorMap.has(normalizedColor)) {
                  colorMap.set(normalizedColor, {
                    color: normalizedColor,
                    elements: [],
                  });
                }
                if (normalizedColor) {
                  colorMap
                    .get(normalizedColor)
                    .elements.push({ element: stop, property: "stop-color" });
                }
              }
            });
          }
        }
      }

      const resolveInherited = (node, prop) => {
        let cur = node.parentElement;
        while (cur) {
          const attr = cur.getAttribute(prop);
          if (attr && attr !== "none" && attr !== "transparent") return attr;
          const st = cur.getAttribute("style");
          if (st) {
            const m = st.match(new RegExp(prop + ":\\s*([^;]+)"));
            if (m) return m[1];
            if (prop === "fill") {
              const cm = st.match(/color:\s*([^;]+)/);
              if (cm) return cm[1];
            }
          }
          const colorAttr = cur.getAttribute("color");
          if (colorAttr && prop === "fill") return colorAttr;
          cur = cur.parentElement;
        }
        return null;
      };

      if (!el.getAttribute("fill") && !el.getAttribute("style")) {
        const inheritedFill = resolveInherited(el, "fill");
        if (inheritedFill && inheritedFill !== "none" && inheritedFill !== "transparent") {
          const normalizedColor = normalizeColor(inheritedFill);
          if (normalizedColor && !colorMap.has(normalizedColor)) {
            colorMap.set(normalizedColor, {
              color: normalizedColor,
              elements: [],
            });
          }
          if (normalizedColor) {
            colorMap
              .get(normalizedColor)
              .elements.push({ element: el, property: "fill" });
          }
        }
      }
    });

    const uniqueColors = Array.from(colorMap.keys());
    const colorList = uniqueColors.map((color, index) => ({
      id: index,
      name: getColorName(index),
      value: color.toUpperCase(),
      elements: colorMap.get(color).elements,
    }));

    return {
      colors: colorList.length > 0
        ? colorList
        : [
            { id: 0, name: "Primary Fill", value: "#000000", elements: [] },
            { id: 1, name: "Accent", value: "#FF0050", elements: [] },
            { id: 2, name: "Secondary", value: "#00F2EA", elements: [] },
          ],
      dom: doc,
    };
  } catch (error) {
    console.error("Error extracting colors:", error);
    return {
      colors: [
        { id: 0, name: "Primary Fill", value: "#000000", elements: [] },
        { id: 1, name: "Accent", value: "#FF0050", elements: [] },
        { id: 2, name: "Secondary", value: "#00F2EA", elements: [] },
      ],
      dom: null,
    };
  }
};

export const applyTransformationsToSVG = (svgText, transform, dimensions = null) => {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgText, "image/svg+xml");
    const svgElement = doc.querySelector("svg");

    if (!svgElement) return svgText;

    // Get original viewBox or create one
    let viewBox = svgElement.getAttribute("viewBox");
    if (!viewBox) {
      const width = svgElement.getAttribute("width") || "100";
      const height = svgElement.getAttribute("height") || "100";
      viewBox = `0 0 ${width} ${height}`;
      svgElement.setAttribute("viewBox", viewBox);
    }

    // Apply dimensions if provided
    if (dimensions) {
      svgElement.setAttribute("width", dimensions.width);
      svgElement.setAttribute("height", dimensions.height);
    }

    const [vbX, vbY, vbWidth, vbHeight] = viewBox.split(" ").map(Number);
    const centerX = vbX + vbWidth / 2;
    const centerY = vbY + vbHeight / 2;

    // Build transform string
    let transformStr = "";

    // Apply rotation
    if (transform.rotation !== 0) {
      transformStr += `rotate(${transform.rotation} ${centerX} ${centerY}) `;
    }

    // Apply flips using scale
    if (transform.flipX || transform.flipY) {
      const scaleX = transform.flipX ? -1 : 1;
      const scaleY = transform.flipY ? -1 : 1;
      transformStr += `translate(${transform.flipX ? vbWidth : 0} ${
        transform.flipY ? vbHeight : 0
      }) scale(${scaleX} ${scaleY}) `;
    }

    if (transformStr) {
      // Wrap all content in a group with transform
      const g = doc.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("transform", transformStr.trim());

      // Move all children to the group
      while (svgElement.firstChild) {
        g.appendChild(svgElement.firstChild);
      }

      svgElement.appendChild(g);
    }

    // Serialize back to string
    const serializer = new XMLSerializer();
    return serializer.serializeToString(doc);
  } catch (error) {
    console.error("Error applying transformations to SVG:", error);
    return svgText;
  }
};

// Get transform style for CSS
export const getTransformStyle = (transform) => {
  return {
    transform: `rotate(${transform.rotation}deg) scaleX(${
      transform.flipX ? -1 : 1
    }) scaleY(${transform.flipY ? -1 : 1})`,
    transition: "transform 0.3s ease",
  };
};

// Change color of a specific SVG element by index
export const changeSVGElementColor = (svgText, elementIndex, newColor, preferredProperty) => {
  try {
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
    const allElements = svgDoc.querySelectorAll("path, circle, rect, ellipse, polygon, polyline, line, text");

    if (elementIndex < 0 || elementIndex >= allElements.length) return svgText;

    const targetElement = allElements[elementIndex];
    let property = preferredProperty;
    if (property !== "fill" && property !== "stroke") {
      const fill = targetElement.getAttribute("fill") || targetElement.style?.getPropertyValue("fill");
      const stroke = targetElement.getAttribute("stroke") || targetElement.style?.getPropertyValue("stroke");
      property = fill && fill !== "none" ? "fill" : stroke && stroke !== "none" ? "stroke" : "fill";
    }

    // Inline style takes precedence over SVG presentation attributes and class rules.
    targetElement.style.setProperty(property, newColor, "important");
    return new XMLSerializer().serializeToString(svgDoc);
  } catch (error) {
    console.error("Error changing SVG element color:", error);
    return svgText;
  }
};
// Get element data for identification (used for layer selection)
export const getElementData = (element, svgContainer) => {
  const elementData = {
    tagName: element.tagName,
    attributes: {},
    index: -1
  };

  // Store all attributes
  for (let attr of element.attributes) {
    elementData.attributes[attr.name] = attr.value;
  }

  // Find index in current SVG
  if (svgContainer) {
    const svgElement = svgContainer.querySelector("svg");
    if (svgElement) {
      const allElements = svgElement.querySelectorAll("path, circle, rect, ellipse, polygon, polyline, line, text");
      elementData.index = Array.from(allElements).indexOf(element);
    }
  }

  return elementData;
};

