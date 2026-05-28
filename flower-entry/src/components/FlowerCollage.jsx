import { useMemo } from 'react';

// Import actual flower PNGs from assets
import daisyImg from '../assets/flowers/daisy.png';
import lilyImg from '../assets/flowers/lily.png';
import peonyImg from '../assets/flowers/peony.png';
import roseImg from '../assets/flowers/rose.png';
import tulipImg from '../assets/flowers/tulip.png';

const FLOWER_IMAGES = {
  daisy: daisyImg,
  lily: lilyImg,
  peony: peonyImg,
  rose: roseImg,
  tulip: tulipImg,
};

// Generate a dense grid of flowers to completely fill the viewport
// We create ~120 flowers in multiple overlapping layers
const COLLAGE_ITEMS = [
  // ═══════════════════════════════════════════════════════════════
  // LAYER 1 — Deep background (z: 1-2), large blurred flowers
  // ═══════════════════════════════════════════════════════════════
  { type: 'peony', x: 5, y: 5, size: 320, z: 1, dir: 'top-left', delay: 0.0, dur: 2.0, rS: -30, rE: 10, blur: 3 },
  { type: 'rose', x: 30, y: 3, size: 300, z: 1, dir: 'top', delay: 0.1, dur: 1.8, rS: 20, rE: -5, blur: 3 },
  { type: 'lily', x: 55, y: 5, size: 310, z: 1, dir: 'top', delay: 0.15, dur: 1.9, rS: -15, rE: 8, blur: 3 },
  { type: 'daisy', x: 80, y: 3, size: 290, z: 1, dir: 'top-right', delay: 0.05, dur: 2.1, rS: 40, rE: -12, blur: 3 },
  { type: 'tulip', x: 95, y: 8, size: 310, z: 1, dir: 'top-right', delay: 0.2, dur: 1.7, rS: -50, rE: 15, blur: 3 },
  
  { type: 'rose', x: 3, y: 25, size: 300, z: 1, dir: 'left', delay: 0.25, dur: 1.9, rS: 60, rE: -10, blur: 2 },
  { type: 'tulip', x: 20, y: 22, size: 280, z: 2, dir: 'top-left', delay: 0.35, dur: 2.0, rS: -20, rE: 25, blur: 2 },
  { type: 'peony', x: 42, y: 20, size: 310, z: 2, dir: 'top', delay: 0.3, dur: 1.8, rS: 35, rE: -8, blur: 2 },
  { type: 'lily', x: 65, y: 18, size: 290, z: 1, dir: 'top', delay: 0.4, dur: 2.1, rS: -45, rE: 20, blur: 3 },
  { type: 'daisy', x: 85, y: 25, size: 300, z: 2, dir: 'right', delay: 0.28, dur: 1.7, rS: 55, rE: -15, blur: 2 },
  { type: 'rose', x: 98, y: 22, size: 280, z: 1, dir: 'right', delay: 0.32, dur: 2.0, rS: -30, rE: 12, blur: 3 },

  { type: 'peony', x: 2, y: 45, size: 310, z: 1, dir: 'left', delay: 0.45, dur: 1.9, rS: 25, rE: -18, blur: 2 },
  { type: 'daisy', x: 18, y: 42, size: 280, z: 2, dir: 'left', delay: 0.5, dur: 2.0, rS: -60, rE: 8, blur: 2 },
  { type: 'tulip', x: 38, y: 40, size: 300, z: 2, dir: 'top', delay: 0.55, dur: 1.8, rS: 40, rE: -20, blur: 2 },
  { type: 'rose', x: 58, y: 45, size: 290, z: 1, dir: 'bottom', delay: 0.48, dur: 2.1, rS: -35, rE: 15, blur: 3 },
  { type: 'lily', x: 78, y: 42, size: 310, z: 2, dir: 'right', delay: 0.52, dur: 1.7, rS: 50, rE: -10, blur: 2 },
  { type: 'peony', x: 97, y: 45, size: 290, z: 1, dir: 'right', delay: 0.42, dur: 2.0, rS: -25, rE: 22, blur: 3 },

  { type: 'lily', x: 5, y: 65, size: 300, z: 1, dir: 'left', delay: 0.6, dur: 1.9, rS: 70, rE: -5, blur: 2 },
  { type: 'rose', x: 22, y: 62, size: 280, z: 2, dir: 'bottom-left', delay: 0.65, dur: 2.0, rS: -40, rE: 18, blur: 2 },
  { type: 'daisy', x: 45, y: 65, size: 310, z: 2, dir: 'bottom', delay: 0.7, dur: 1.8, rS: 30, rE: -25, blur: 2 },
  { type: 'peony', x: 68, y: 62, size: 290, z: 1, dir: 'bottom', delay: 0.62, dur: 2.1, rS: -55, rE: 12, blur: 3 },
  { type: 'tulip', x: 88, y: 65, size: 300, z: 2, dir: 'right', delay: 0.68, dur: 1.7, rS: 45, rE: -15, blur: 2 },

  { type: 'daisy', x: 3, y: 85, size: 310, z: 1, dir: 'bottom-left', delay: 0.75, dur: 1.9, rS: -20, rE: 30, blur: 3 },
  { type: 'tulip', x: 25, y: 88, size: 290, z: 1, dir: 'bottom', delay: 0.8, dur: 2.0, rS: 65, rE: -8, blur: 2 },
  { type: 'lily', x: 50, y: 85, size: 300, z: 2, dir: 'bottom', delay: 0.78, dur: 1.8, rS: -50, rE: 15, blur: 2 },
  { type: 'rose', x: 75, y: 88, size: 280, z: 1, dir: 'bottom', delay: 0.82, dur: 2.1, rS: 35, rE: -22, blur: 3 },
  { type: 'peony', x: 95, y: 85, size: 320, z: 1, dir: 'bottom-right', delay: 0.72, dur: 1.7, rS: -40, rE: 10, blur: 2 },

  // ═══════════════════════════════════════════════════════════════
  // LAYER 2 — Midground flowers (z: 3-5), sharp and colorful
  // ═══════════════════════════════════════════════════════════════
  // Top edge cluster
  { type: 'rose', x: 8, y: 0, size: 260, z: 4, dir: 'top-left', delay: 0.2, dur: 1.6, rS: -60, rE: 5, blur: 0 },
  { type: 'peony', x: 22, y: -2, size: 280, z: 3, dir: 'top', delay: 0.3, dur: 1.7, rS: 30, rE: -10, blur: 0 },
  { type: 'lily', x: 38, y: 2, size: 250, z: 4, dir: 'top', delay: 0.4, dur: 1.5, rS: -25, rE: 15, blur: 0 },
  { type: 'tulip', x: 52, y: -1, size: 240, z: 3, dir: 'top', delay: 0.35, dur: 1.8, rS: 45, rE: -8, blur: 0 },
  { type: 'daisy', x: 68, y: 1, size: 260, z: 4, dir: 'top', delay: 0.25, dur: 1.6, rS: -40, rE: 20, blur: 0 },
  { type: 'rose', x: 85, y: -1, size: 270, z: 3, dir: 'top-right', delay: 0.45, dur: 1.7, rS: 55, rE: -12, blur: 0 },

  // Left edge cluster
  { type: 'tulip', x: -2, y: 15, size: 250, z: 4, dir: 'left', delay: 0.5, dur: 1.6, rS: 70, rE: -5, blur: 0 },
  { type: 'lily', x: 0, y: 35, size: 260, z: 3, dir: 'left', delay: 0.55, dur: 1.8, rS: -35, rE: 25, blur: 0 },
  { type: 'peony', x: -1, y: 55, size: 280, z: 4, dir: 'left', delay: 0.6, dur: 1.5, rS: 50, rE: -15, blur: 0 },
  { type: 'daisy', x: 1, y: 75, size: 240, z: 3, dir: 'left', delay: 0.65, dur: 1.7, rS: -60, rE: 10, blur: 0 },

  // Right edge cluster
  { type: 'rose', x: 100, y: 12, size: 270, z: 4, dir: 'right', delay: 0.48, dur: 1.6, rS: -45, rE: 18, blur: 0 },
  { type: 'daisy', x: 101, y: 33, size: 250, z: 3, dir: 'right', delay: 0.58, dur: 1.8, rS: 40, rE: -20, blur: 0 },
  { type: 'tulip', x: 100, y: 53, size: 260, z: 4, dir: 'right', delay: 0.63, dur: 1.5, rS: -30, rE: 12, blur: 0 },
  { type: 'lily', x: 101, y: 73, size: 280, z: 3, dir: 'right', delay: 0.68, dur: 1.7, rS: 65, rE: -8, blur: 0 },

  // Bottom edge cluster
  { type: 'peony', x: 10, y: 100, size: 280, z: 4, dir: 'bottom-left', delay: 0.7, dur: 1.6, rS: -50, rE: 15, blur: 0 },
  { type: 'tulip', x: 28, y: 101, size: 250, z: 3, dir: 'bottom', delay: 0.75, dur: 1.8, rS: 35, rE: -25, blur: 0 },
  { type: 'rose', x: 45, y: 100, size: 260, z: 4, dir: 'bottom', delay: 0.72, dur: 1.5, rS: -40, rE: 10, blur: 0 },
  { type: 'daisy', x: 62, y: 101, size: 240, z: 3, dir: 'bottom', delay: 0.78, dur: 1.7, rS: 55, rE: -18, blur: 0 },
  { type: 'lily', x: 80, y: 100, size: 270, z: 4, dir: 'bottom-right', delay: 0.73, dur: 1.6, rS: -25, rE: 22, blur: 0 },
  { type: 'rose', x: 95, y: 101, size: 260, z: 3, dir: 'bottom-right', delay: 0.8, dur: 1.8, rS: 45, rE: -10, blur: 0 },

  // Interior mid-density fill
  { type: 'peony', x: 15, y: 15, size: 240, z: 5, dir: 'top-left', delay: 0.85, dur: 1.6, rS: -20, rE: 12, blur: 0 },
  { type: 'daisy', x: 35, y: 12, size: 220, z: 4, dir: 'top', delay: 0.9, dur: 1.7, rS: 30, rE: -8, blur: 0 },
  { type: 'rose', x: 55, y: 15, size: 230, z: 5, dir: 'top', delay: 0.88, dur: 1.5, rS: -45, rE: 20, blur: 0 },
  { type: 'tulip', x: 75, y: 12, size: 250, z: 4, dir: 'top-right', delay: 0.92, dur: 1.8, rS: 50, rE: -15, blur: 0 },
  { type: 'lily', x: 90, y: 15, size: 240, z: 5, dir: 'right', delay: 0.87, dur: 1.6, rS: -35, rE: 10, blur: 0 },

  { type: 'rose', x: 10, y: 30, size: 220, z: 4, dir: 'left', delay: 0.95, dur: 1.7, rS: 40, rE: -12, blur: 0 },
  { type: 'lily', x: 30, y: 28, size: 250, z: 5, dir: 'top', delay: 1.0, dur: 1.5, rS: -55, rE: 18, blur: 0 },
  { type: 'tulip', x: 48, y: 30, size: 230, z: 4, dir: 'top', delay: 0.98, dur: 1.8, rS: 25, rE: -20, blur: 0 },
  { type: 'peony', x: 70, y: 28, size: 260, z: 5, dir: 'right', delay: 1.05, dur: 1.6, rS: -30, rE: 15, blur: 0 },
  { type: 'daisy', x: 90, y: 30, size: 220, z: 4, dir: 'right', delay: 1.02, dur: 1.7, rS: 60, rE: -8, blur: 0 },

  { type: 'tulip', x: 12, y: 50, size: 240, z: 5, dir: 'left', delay: 1.1, dur: 1.6, rS: -40, rE: 22, blur: 0 },
  { type: 'peony', x: 32, y: 48, size: 260, z: 4, dir: 'left', delay: 1.15, dur: 1.8, rS: 35, rE: -10, blur: 0 },
  { type: 'daisy', x: 50, y: 50, size: 230, z: 5, dir: 'bottom', delay: 1.12, dur: 1.5, rS: -25, rE: 15, blur: 0 },
  { type: 'rose', x: 68, y: 48, size: 250, z: 4, dir: 'right', delay: 1.18, dur: 1.7, rS: 50, rE: -18, blur: 0 },
  { type: 'lily', x: 88, y: 50, size: 240, z: 5, dir: 'right', delay: 1.08, dur: 1.6, rS: -45, rE: 12, blur: 0 },

  { type: 'daisy', x: 10, y: 70, size: 230, z: 4, dir: 'left', delay: 1.2, dur: 1.7, rS: 65, rE: -5, blur: 0 },
  { type: 'rose', x: 28, y: 68, size: 250, z: 5, dir: 'bottom-left', delay: 1.25, dur: 1.5, rS: -30, rE: 20, blur: 0 },
  { type: 'lily', x: 48, y: 70, size: 240, z: 4, dir: 'bottom', delay: 1.22, dur: 1.8, rS: 40, rE: -15, blur: 0 },
  { type: 'tulip', x: 68, y: 68, size: 260, z: 5, dir: 'bottom', delay: 1.28, dur: 1.6, rS: -55, rE: 10, blur: 0 },
  { type: 'peony', x: 88, y: 70, size: 230, z: 4, dir: 'right', delay: 1.2, dur: 1.7, rS: 30, rE: -22, blur: 0 },

  { type: 'lily', x: 12, y: 88, size: 250, z: 5, dir: 'bottom-left', delay: 1.3, dur: 1.6, rS: -20, rE: 25, blur: 0 },
  { type: 'tulip', x: 35, y: 90, size: 230, z: 4, dir: 'bottom', delay: 1.35, dur: 1.8, rS: 55, rE: -8, blur: 0 },
  { type: 'peony', x: 55, y: 88, size: 260, z: 5, dir: 'bottom', delay: 1.32, dur: 1.5, rS: -45, rE: 15, blur: 0 },
  { type: 'daisy', x: 78, y: 90, size: 240, z: 4, dir: 'bottom-right', delay: 1.38, dur: 1.7, rS: 35, rE: -20, blur: 0 },
  { type: 'rose', x: 92, y: 88, size: 250, z: 5, dir: 'bottom-right', delay: 1.3, dur: 1.6, rS: -60, rE: 10, blur: 0 },

  // ═══════════════════════════════════════════════════════════════
  // LAYER 3 — Foreground / statement flowers (z: 6-8), big & bold
  // ═══════════════════════════════════════════════════════════════
  // Corner anchors — massive flowers
  { type: 'peony', x: -5, y: -5, size: 380, z: 8, dir: 'top-left', delay: 0.0, dur: 1.8, rS: -90, rE: -15, blur: 0 },
  { type: 'rose', x: 105, y: -5, size: 370, z: 8, dir: 'top-right', delay: 0.1, dur: 1.9, rS: 80, rE: 10, blur: 0 },
  { type: 'rose', x: -5, y: 105, size: 360, z: 8, dir: 'bottom-left', delay: 0.15, dur: 2.0, rS: -70, rE: 20, blur: 0 },
  { type: 'peony', x: 105, y: 105, size: 380, z: 8, dir: 'bottom-right', delay: 0.05, dur: 1.7, rS: 90, rE: -10, blur: 0 },

  // Edge anchors — large flowers
  { type: 'lily', x: 50, y: -5, size: 320, z: 7, dir: 'top', delay: 0.2, dur: 1.6, rS: -30, rE: 8, blur: 0 },
  { type: 'tulip', x: -5, y: 50, size: 310, z: 7, dir: 'left', delay: 0.25, dur: 1.8, rS: 45, rE: -12, blur: 0 },
  { type: 'daisy', x: 105, y: 50, size: 320, z: 7, dir: 'right', delay: 0.22, dur: 1.7, rS: -50, rE: 15, blur: 0 },
  { type: 'peony', x: 50, y: 105, size: 330, z: 7, dir: 'bottom', delay: 0.28, dur: 1.9, rS: 35, rE: -8, blur: 0 },

  // Interior foreground highlights
  { type: 'rose', x: 25, y: 20, size: 280, z: 6, dir: 'top-left', delay: 0.5, dur: 1.7, rS: -40, rE: 15, blur: 0 },
  { type: 'peony', x: 75, y: 20, size: 290, z: 6, dir: 'top-right', delay: 0.55, dur: 1.6, rS: 35, rE: -10, blur: 0 },
  { type: 'lily', x: 25, y: 80, size: 270, z: 6, dir: 'bottom-left', delay: 0.6, dur: 1.8, rS: -55, rE: 20, blur: 0 },
  { type: 'tulip', x: 75, y: 80, size: 280, z: 6, dir: 'bottom-right', delay: 0.58, dur: 1.5, rS: 50, rE: -15, blur: 0 },
  { type: 'daisy', x: 50, y: 35, size: 260, z: 7, dir: 'top', delay: 0.65, dur: 1.7, rS: -20, rE: 12, blur: 0 },
  { type: 'rose', x: 50, y: 65, size: 270, z: 7, dir: 'bottom', delay: 0.68, dur: 1.6, rS: 30, rE: -8, blur: 0 },
  { type: 'tulip', x: 20, y: 50, size: 250, z: 6, dir: 'left', delay: 0.72, dur: 1.8, rS: -45, rE: 18, blur: 0 },
  { type: 'lily', x: 80, y: 50, size: 260, z: 6, dir: 'right', delay: 0.7, dur: 1.5, rS: 60, rE: -10, blur: 0 },

  // ═══════════════════════════════════════════════════════════════
  // LAYER 4 — Gap fillers (z: 9-10), small to medium, last to arrive
  // ═══════════════════════════════════════════════════════════════
  { type: 'daisy', x: 15, y: 8, size: 180, z: 9, dir: 'top-left', delay: 1.4, dur: 1.4, rS: -25, rE: 15, blur: 0 },
  { type: 'tulip', x: 45, y: 8, size: 170, z: 9, dir: 'top', delay: 1.45, dur: 1.5, rS: 40, rE: -10, blur: 0 },
  { type: 'rose', x: 62, y: 10, size: 190, z: 9, dir: 'top', delay: 1.5, dur: 1.3, rS: -35, rE: 20, blur: 0 },
  { type: 'peony', x: 80, y: 8, size: 180, z: 9, dir: 'top-right', delay: 1.48, dur: 1.6, rS: 50, rE: -8, blur: 0 },

  { type: 'lily', x: 5, y: 38, size: 190, z: 9, dir: 'left', delay: 1.55, dur: 1.4, rS: -60, rE: 12, blur: 0 },
  { type: 'rose', x: 95, y: 38, size: 180, z: 9, dir: 'right', delay: 1.58, dur: 1.5, rS: 30, rE: -15, blur: 0 },
  { type: 'tulip', x: 5, y: 60, size: 170, z: 9, dir: 'left', delay: 1.6, dur: 1.3, rS: -40, rE: 18, blur: 0 },
  { type: 'peony', x: 95, y: 60, size: 200, z: 9, dir: 'right', delay: 1.62, dur: 1.6, rS: 55, rE: -10, blur: 0 },

  { type: 'daisy', x: 15, y: 92, size: 180, z: 9, dir: 'bottom-left', delay: 1.65, dur: 1.4, rS: -20, rE: 25, blur: 0 },
  { type: 'lily', x: 40, y: 95, size: 190, z: 9, dir: 'bottom', delay: 1.68, dur: 1.5, rS: 45, rE: -8, blur: 0 },
  { type: 'rose', x: 60, y: 93, size: 170, z: 9, dir: 'bottom', delay: 1.7, dur: 1.3, rS: -50, rE: 15, blur: 0 },
  { type: 'tulip', x: 85, y: 95, size: 180, z: 9, dir: 'bottom-right', delay: 1.72, dur: 1.6, rS: 35, rE: -20, blur: 0 },

  // Center gap fillers
  { type: 'peony', x: 40, y: 38, size: 200, z: 10, dir: 'top', delay: 1.75, dur: 1.4, rS: -15, rE: 10, blur: 0 },
  { type: 'daisy', x: 60, y: 38, size: 190, z: 10, dir: 'right', delay: 1.78, dur: 1.5, rS: 30, rE: -12, blur: 0 },
  { type: 'rose', x: 40, y: 58, size: 210, z: 10, dir: 'left', delay: 1.8, dur: 1.3, rS: -40, rE: 18, blur: 0 },
  { type: 'lily', x: 60, y: 58, size: 200, z: 10, dir: 'bottom', delay: 1.82, dur: 1.6, rS: 25, rE: -8, blur: 0 },
  { type: 'tulip', x: 50, y: 48, size: 180, z: 10, dir: 'top', delay: 1.85, dur: 1.4, rS: -35, rE: 15, blur: 0 },

  // Final scattered micro-fillers
  { type: 'daisy', x: 25, y: 38, size: 160, z: 10, dir: 'left', delay: 1.9, dur: 1.3, rS: 20, rE: -5, blur: 0 },
  { type: 'tulip', x: 75, y: 38, size: 150, z: 10, dir: 'right', delay: 1.92, dur: 1.4, rS: -30, rE: 10, blur: 0 },
  { type: 'rose', x: 25, y: 58, size: 160, z: 10, dir: 'left', delay: 1.95, dur: 1.5, rS: 45, rE: -15, blur: 0 },
  { type: 'lily', x: 75, y: 58, size: 170, z: 10, dir: 'right', delay: 1.98, dur: 1.3, rS: -50, rE: 20, blur: 0 },
  { type: 'peony', x: 38, y: 25, size: 150, z: 10, dir: 'top', delay: 2.0, dur: 1.4, rS: 15, rE: -8, blur: 0 },
  { type: 'daisy', x: 62, y: 25, size: 160, z: 10, dir: 'top', delay: 2.02, dur: 1.5, rS: -25, rE: 12, blur: 0 },
  { type: 'tulip', x: 38, y: 75, size: 170, z: 10, dir: 'bottom', delay: 2.05, dur: 1.3, rS: 40, rE: -10, blur: 0 },
  { type: 'lily', x: 62, y: 75, size: 160, z: 10, dir: 'bottom', delay: 2.08, dur: 1.4, rS: -35, rE: 15, blur: 0 },
];

export default function FlowerCollage({ mode = 'collage', showRevealPrompt, isDimmed, onTap }) {
  // Map directions to starting offsets (expressed in viewport percentage translations)
  const getStartOffsets = (dir) => {
    switch (dir) {
      case 'top': return { x: '0%', y: '-150%' };
      case 'bottom': return { x: '0%', y: '150%' };
      case 'left': return { x: '-150%', y: '0%' };
      case 'right': return { x: '150%', y: '0%' };
      case 'top-left': return { x: '-150%', y: '-150%' };
      case 'top-right': return { x: '150%', y: '-150%' };
      case 'bottom-left': return { x: '-150%', y: '150%' };
      case 'bottom-right': return { x: '150%', y: '150%' };
      default: return { x: '0%', y: '-150%' };
    }
  };

  const items = useMemo(() => {
    return COLLAGE_ITEMS.map((item, idx) => {
      const offsets = getStartOffsets(item.dir);
      const borderTarget = getBorderTarget(item, idx);
      // Give each element a unique slow floating frequency
      const floatDelay = -(idx * 0.27).toFixed(1);
      const floatDuration = (5 + (idx % 7) * 1.2).toFixed(1);

      return {
        ...item,
        id: idx,
        imgSrc: FLOWER_IMAGES[item.type],
        xStart: offsets.x,
        yStart: offsets.y,
        borderX: borderTarget.x,
        borderY: borderTarget.y,
        borderScale: borderTarget.scale,
        floatDelay: `${floatDelay}s`,
        floatDuration: `${floatDuration}s`
      };
    });
  }, []);

  return (
    <div
      className={`collage-container collage-container--${mode} ${isDimmed ? 'collage-container--dimmed' : ''}`}
      onClick={onTap}
      id="flower-collage"
    >
      <div className="collage-viewport">
        {items.map((f) => (
          <div
            key={f.id}
            className={`collage-flower-wrapper ${f.blur ? 'collage-flower-wrapper--blurred' : ''}`}
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              zIndex: f.z,
              '--delay': `${f.delay}s`,
              '--duration': `${f.dur}s`,
              '--x-start': f.xStart,
              '--y-start': f.yStart,
              '--border-left': `${f.borderX}%`,
              '--border-top': `${f.borderY}%`,
              '--border-scale': f.borderScale,
              '--rot-start': `${f.rS}deg`,
              '--rot-end': `${f.rE}deg`,
              ...(f.blur ? { filter: `blur(${f.blur}px)` } : {}),
            }}
          >
            <div
              className="collage-flower-inner"
              style={{
                '--float-delay': f.floatDelay,
                '--float-duration': f.floatDuration,
              }}
            >
              <img
                src={f.imgSrc}
                alt={f.type}
                className="collage-flower-img"
                draggable="false"
              />
            </div>
          </div>
        ))}
      </div>

      {/* "Tap the flowers to reveal" Call to Action */}
      <div className={`reveal-pill-wrapper ${showRevealPrompt ? 'reveal-pill-wrapper--visible' : ''}`}>
        <div className="reveal-pill">
          Tap the flowers to reveal
        </div>
      </div>
    </div>
  );
}

function getBorderTarget(item, index) {
  const dx = item.x - 50;
  const dy = item.y - 50;
  const horizontalSide = Math.abs(dx) > Math.abs(dy);
  const side = horizontalSide
    ? (dx < 0 ? 'left' : 'right')
    : (dy < 0 ? 'top' : 'bottom');

  const spread = (index * 13) % 88;
  const inset = 3 + (index % 4) * 2.3;
  const scale = item.z >= 8 ? 0.62 : item.z >= 5 ? 0.55 : 0.48;

  if (side === 'left') {
    return { x: inset, y: 6 + spread, scale };
  }

  if (side === 'right') {
    return { x: 100 - inset, y: 6 + spread, scale };
  }

  if (side === 'top') {
    return { x: 6 + spread, y: inset, scale };
  }

  return { x: 6 + spread, y: 100 - inset, scale };
}
