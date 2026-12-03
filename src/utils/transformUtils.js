//  Rotate left (counter-clockwise)
export const rotateLeft = (currentTransform) => ({
  ...currentTransform,
  rotation: currentTransform.rotation - 90
});

//  Rotate right (clockwise)
export const rotateRight = (currentTransform) => ({
  ...currentTransform,
  rotation: currentTransform.rotation + 90
});

//  Flip horizontal
export const flipHorizontal = (currentTransform) => ({
  ...currentTransform,
  flipX: !currentTransform.flipX
});

// Flip vertical
export const flipVertical = (currentTransform) => ({
  ...currentTransform,
  flipY: !currentTransform.flipY
});

// Reset transform to default
export const resetTransform = () => ({
  rotation: 0,
  flipX: false,
  flipY: false
});

// Parse transform string from SVG and return transform object
export const parseTransformString = (transformStr) => {
  const transform = { rotation: 0, flipX: false, flipY: false };
  if (!transformStr) return transform;

  // Match rotate(deg cx cy)
  const rotateMatch = transformStr.match(/rotate\(([^)]+)\)/);
  if (rotateMatch) {
    const parts = rotateMatch[1].split(/\s+/);
    transform.rotation = parseFloat(parts[0]) || 0;
  }

  // Match scale(x y) - if x is negative, flipX; if y negative, flipY
  const scaleMatch = transformStr.match(/scale\(([^)]+)\)/);
  if (scaleMatch) {
    const parts = scaleMatch[1].split(/\s+/);
    const scaleX = parseFloat(parts[0]) || 1;
    const scaleY = parseFloat(parts[1] || parts[0]) || 1;
    transform.flipX = scaleX < 0;
    transform.flipY = scaleY < 0;
  }

  return transform;
};