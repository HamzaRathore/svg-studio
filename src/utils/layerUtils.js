// Parse top-level children of the SVG as layers
export const parseSvgLayers = (dom) => {
  try {
    if (!dom) return [];
    const svgEl = dom.querySelector('svg');
    if (!svgEl) return [];

    const children = Array.from(svgEl.children);
    if (!children.length) return [];

    return children.map((el, idx) => {
      const generatedId = `layer-${idx}`;
      const id = el.id || generatedId;

      // Ensure element has an id in the DOM so selection can target it
      if (!el.id) {
        el.id = id;
      }

      const name = el.getAttribute('id') || el.getAttribute('data-name') || `${el.tagName.toLowerCase()} ${idx + 1}`;
      // store a data-name for UI if no explicit id/name exists
      if (!el.getAttribute('data-name') && !el.getAttribute('id')) {
        el.setAttribute('data-name', name);
      }

      const displayAttr = el.getAttribute && el.getAttribute('display');
      const styleDisplay = el.style && el.style.display;
      const visible = !(displayAttr === 'none' || styleDisplay === 'none');
      return {
        id,
        name,
        visible,
        locked: false,
      };
    });
  } catch (err) {
    console.error('Error parsing SVG layers:', err);
    return [];
  }
};

 // Toggle layer visibility in SVG DOM
export const toggleLayerVisibilityInDom = (svgDom, layerId) => {
  if (!svgDom) return null;

  const svgEl = svgDom.querySelector('svg');
  if (!svgEl) return null;

  const target = svgEl.querySelector(`#${CSS.escape(layerId)}`);
  if (!target) return null;

  const isHidden =
    target.getAttribute('display') === 'none' ||
    target.style.display === 'none';

  if (isHidden) {
    target.removeAttribute('display');
    target.style.display = '';
  } else {
    target.setAttribute('display', 'none');
  }

  const serializer = new XMLSerializer();
  return {
    updatedSVG: serializer.serializeToString(svgDom),
    visible: isHidden,
  };
};


 // Toggle layer lock state (UI only)
export const toggleLayerLock = (layerId, svgLayers, setSvgLayers) => {
  setSvgLayers(
    svgLayers.map((l) => (l.id === layerId ? { ...l, locked: !l.locked } : l))
  );
};