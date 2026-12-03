import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FrameShell } from "../FrameShell";
import { FormatId } from "../safeZones";
import { THEME } from "../theme";

export interface CodeToAppShowcaseProps {
  format?: FormatId;
  showSafeZones?: boolean;
  durationSeconds?: number;
  kicker: string;
  title: string;
  subtitle?: string;
  commandOrSnippet: string;
  screenshot: string;
  highlights?: string[];
  footer: string;
}

const resolveSrc = (src: string) =>
  src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")
    ? src
    : staticFile(src);

export const CodeToAppShowcase: React.FC<CodeToAppShowcaseProps> = ({
  format = "blog-square",
  showSafeZones = false,
  kicker,
  title,
  subtitle,
  commandOrSnippet,
  screenshot,
  highlights = [],
  footer,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const switchFrame = Math.round(durationInFrames * 0.42);
  const showShot = interpolate(frame, [switchFrame - 8, switchFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <FrameShell
      format={format}
      showSafeZones={showSafeZones}
      kicker={kicker}
      title={title}
      subtitle={subtitle}
      footer={footer}
      headerOpacity={1}
      footerOpacity={1}
    >
      <div
        style={{
          position: "relative",
          flex: 1,
          minHeight: 340,
          background: THEME.surface,
          border: `1px solid ${THEME.line}`,
          borderRadius: 14,
          overflow: "hidden",
        }}
      >
        <pre
          style={{
            position: "absolute",
            inset: 0,
            margin: 0,
            padding: 28,
            fontFamily: THEME.fontMono,
            fontSize: 22,
            lineHeight: 1.55,
            color: THEME.data,
            opacity: 1 - showShot,
            whiteSpace: "pre-wrap",
          }}
        >
          {commandOrSnippet}
        </pre>

        <div style={{ position: "absolute", inset: 0, opacity: showShot }}>
          {screenshot ? (
            <Img
              src={resolveSrc(screenshot)}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          ) : null}
          {highlights.length ? (
            <div style={{ position: "absolute", bottom: 16, left: 16, right: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {highlights.slice(0, 3).map((h) => (
                <span
                  key={h}
                  style={{
                    background: "rgba(16, 18, 21, 0.88)",
                    border: `1px solid ${THEME.accent}`,
                    color: THEME.ink,
                    fontFamily: THEME.fontMono,
                    fontSize: 16,
                    padding: "6px 12px",
                    borderRadius: 999,
                  }}
                >
                  {h}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </FrameShell>
  );
};
