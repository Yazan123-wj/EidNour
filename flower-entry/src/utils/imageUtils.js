/**
 * Dynamic canvas utility to extract the white background from watercolor botanical assets,
 * generating a transparent PNG base64 Data URL with soft feathered (anti-aliased) edges.
 *
 * @param {string} src The source path of the image.
 * @param {number} threshold The RGB value above which pixels start fading to transparent (0-255).
 * @returns {Promise<string>} A promise resolving to the transparent base64 image string.
 */
export function makeImageTransparent(src, threshold = 242) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i + 0];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // If all R, G, B channels are above the threshold, process transparency
        if (r >= threshold && g >= threshold && b >= threshold) {
          const avg = (r + g + b) / 3;
          
          // Linearly map the alpha channel from 0 (at pure white 255) to 255 (at threshold)
          const ratio = (255 - avg) / (255 - threshold);
          const alpha = Math.floor(ratio * 255);
          
          // Set the alpha channel (ensure it doesn't exceed the original alpha)
          data[i + 3] = Math.max(0, Math.min(alpha, data[i + 3]));
        }
      }
      
      ctx.putImageData(imgData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      // Fallback to original image path in case of loading error
      resolve(src);
    };
  });
}
