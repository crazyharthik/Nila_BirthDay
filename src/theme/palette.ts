/**
 * Palette for SVG and canvas drawing. Mirrors the @theme tokens in
 * src/index.css; change both together.
 */
export const palette = {
  cream: { 50: '#fffaf3', 100: '#fdf4e6', 200: '#f8e8cf', 300: '#f0d7b0' },
  lavender: {
    50: '#f6f3fd',
    100: '#ece6fa',
    200: '#dcd1f4',
    300: '#c4b3ea',
    400: '#a893dc',
    500: '#8b74c8',
    600: '#6f5aa9',
  },
  blush: { 50: '#fff3f5', 100: '#fde6ea', 200: '#f9cfd7', 300: '#f2adbb', 400: '#e88b9f', 500: '#d96a84' },
  midnight: {
    300: '#7c80b8',
    400: '#565a94',
    500: '#383c75',
    600: '#272a5b',
    700: '#1c1e47',
    800: '#141535',
    900: '#0d0e26',
    950: '#08081a',
  },
  gold: { 300: '#f1d79c', 400: '#e6c07a', 500: '#d4a24c', 600: '#b5832f', 700: '#8f6322' },
  ink: { 400: '#a58467', 500: '#8a6648', 600: '#6f4e33', 700: '#5a3d26', 800: '#47301d', 900: '#352315' },
} as const
