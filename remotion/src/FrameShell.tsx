import React from "react";
import { AbsoluteFill } from "remotion";
import { FontFaces } from "./fonts";
import { FormatId, getPreset } from "./safeZones";
import { THEME } from "./theme";

export const SafeZoneOverlay: React.FC<{ format: FormatId; show?: boolean }> = ({
  format,
  show = false,
}) => {
  if (!show) return null;
  const { insets, label } = getPreset(format);
  const danger = "rgba(242, 154, 126, 0.22)";
  const badge: React.CSSProperties = {
    fontFamily: THEME.fontMono,
    fontSize: 18,
    color: "#fff",
    background: "rgba(16, 18, 21, 0.85)",
    padding: "4px 8px",
    borderRadius: 4,
  };
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 50 }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: insets.top, background: danger, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={badge}>TOP UI ({insets.top}px)</span>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: insets.bottom, background: danger, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={badge}>BOTTOM UI / CAPTIONS ({insets.bottom}px)</span>
      </div>
      <div style={{ position: "absolute", top: insets.top, bottom: insets.bottom, left: 0, width: insets.left, background: danger }} />
      <div style={{ position: "absolute", top: insets.top, bottom: insets.bottom, right: 0, width: insets.right, background: danger }} />
      <div
        style={{
          position: "absolute",
          top: insets.top,
          bottom: insets.bottom,
          left: insets.left,
          right: insets.right,
          border: "2px dashed #f29a7e",
          borderRadius: 8,
        }}
      >
        <span style={{ ...badge, position: "absolute", top: -36, left: 0 }}>{label} SAFE</span>
      </div>
    </AbsoluteFill>
  );
};

export interface FrameShellProps {
  format: FormatId;
  showSafeZones?: boolean;
  kicker: string;
  title: string;
  subtitle?: string;
  footer: string;
  headerOpacity?: number;
  footerOpacity?: number;
  children: React.ReactNode;
}

export const FrameShell: React.FC<FrameShellProps> = ({
  format,
  showSafeZones = false,
  kicker,
  title,
  subtitle,
  footer,
  headerOpacity = 1,
  footerOpacity = 1,
  children,
}) => {
  const preset = getPreset(format);
  const { insets } = preset;
  const vertical = preset.height > preset.width;
  const landscape = preset.width > preset.height;

  return (
    <AbsoluteFill
      style={{
        background: THEME.canvas,
        color: THEME.ink,
        fontFamily: THEME.fontSans,
      }}
    >
      <FontFaces />
      <div
        style={{
          position: "absolute",
          top: insets.top,
          bottom: insets.bottom,
          left: insets.left,
          right: insets.right,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: vertical ? 32 : landscape ? 24 : 26,
        }}
      >
        <header style={{ opacity: headerOpacity, flexShrink: 0 }}>
          <div
            style={{
              fontFamily: THEME.fontMono,
              fontSize: vertical ? 24 : 22,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: THEME.data,
              fontWeight: 600,
            }}
          >
            {kicker}
          </div>
          <h1
            style={{
              margin: "10px 0 0",
              fontSize: vertical ? 48 : landscape ? 48 : 44,
              lineHeight: 1.12,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: THEME.ink,
            }}
          >
            {title}
          </h1>
          {subtitle ? (
            <p
              style={{
                margin: "10px 0 0",
                fontSize: vertical ? 26 : 24,
                lineHeight: 1.35,
                color: THEME.muted,
              }}
            >
              {subtitle}
            </p>
          ) : null}
        </header>

        <main
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {children}
        </main>

        <footer
          style={{
            opacity: footerOpacity,
            flexShrink: 0,
            paddingTop: 16,
            borderTop: `1px solid ${THEME.line}`,
            fontFamily: THEME.fontMono,
            fontSize: vertical ? 21 : 20,
            lineHeight: 1.45,
            color: THEME.muted,
          }}
        >
          {footer}
        </footer>
      </div>
      <SafeZoneOverlay format={format} show={showSafeZones} />
    </AbsoluteFill>
  );
};
