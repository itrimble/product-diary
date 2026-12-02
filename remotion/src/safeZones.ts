export type FormatId =
  | "blog-square"
  | "x-landscape"
  | "reels"
  | "shorts"
  | "tiktok"
  | "universal-vertical";

export interface SafeZoneInsets {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface FormatPreset {
  id: FormatId;
  label: string;
  width: number;
  height: number;
  fps: number;
  insets: SafeZoneInsets;
}

export const FORMAT_PRESETS: Record<FormatId, FormatPreset> = {
  "blog-square": {
    id: "blog-square",
    label: "Blog & X Square (1:1)",
    width: 1080,
    height: 1080,
    fps: 30,
    insets: { top: 72, bottom: 72, left: 76, right: 76 },
  },
  "x-landscape": {
    id: "x-landscape",
    label: "X & YouTube Landscape (16:9)",
    width: 1920,
    height: 1080,
    fps: 30,
    insets: { top: 72, bottom: 72, left: 96, right: 96 },
  },
  reels: {
    id: "reels",
    label: "Instagram Reels (9:16)",
    width: 1080,
    height: 1920,
    fps: 30,
    insets: { top: 120, bottom: 270, left: 60, right: 160 },
  },
  shorts: {
    id: "shorts",
    label: "YouTube Shorts (9:16)",
    width: 1080,
    height: 1920,
    fps: 30,
    insets: { top: 150, bottom: 300, left: 100, right: 130 },
  },
  tiktok: {
    id: "tiktok",
    label: "TikTok (9:16)",
    width: 1080,
    height: 1920,
    fps: 30,
    insets: { top: 150, bottom: 420, left: 72, right: 170 },
  },
  "universal-vertical": {
    id: "universal-vertical",
    label: "Universal Vertical (Reels + Shorts + TikTok)",
    width: 1080,
    height: 1920,
    fps: 30,
    insets: { top: 150, bottom: 420, left: 100, right: 170 },
  },
};

export function getPreset(format?: string): FormatPreset {
  if (format && format in FORMAT_PRESETS) {
    return FORMAT_PRESETS[format as FormatId];
  }
  return FORMAT_PRESETS["blog-square"];
}

export function isVerticalFormat(format: FormatId): boolean {
  const p = FORMAT_PRESETS[format];
  return p.height > p.width;
}

export function isLandscapeFormat(format: FormatId): boolean {
  const p = FORMAT_PRESETS[format];
  return p.width > p.height;
}
