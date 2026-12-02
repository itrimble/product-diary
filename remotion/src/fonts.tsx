import React from "react";
import { staticFile } from "remotion";
import { THEME } from "./theme";

export const FontFaces: React.FC = () => (
  <style>
    {`
      @font-face {
        font-family: "Public Sans";
        src: url("${staticFile("fonts/public-sans-latin-wght-normal.woff2")}") format("woff2");
        font-weight: 100 900;
        font-style: normal;
      }
      @font-face {
        font-family: "Public Sans";
        src: url("${staticFile("fonts/public-sans-latin-wght-italic.woff2")}") format("woff2");
        font-weight: 100 900;
        font-style: italic;
      }
      @font-face {
        font-family: "IBM Plex Mono";
        src: url("${staticFile("fonts/ibm-plex-mono-latin-400-normal.woff2")}") format("woff2");
        font-weight: 400;
        font-style: normal;
      }
      * { box-sizing: border-box; }
    `}
  </style>
);

export const FONT_FAMILY = {
  sans: THEME.fontSans,
  mono: THEME.fontMono,
} as const;
