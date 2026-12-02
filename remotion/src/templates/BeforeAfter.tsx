import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FrameShell } from "../FrameShell";
import { FormatId } from "../safeZones";
import { THEME } from "../theme";

export interface BeforeAfterProps {
  format?: FormatId;
  showSafeZones?: boolean;
  durationSeconds?: number;
  kicker: string;
  title: string;
  subtitle?: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  footer: string;
}

const resolveSrc = (src: string) =>
  src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")
    ? src
    : staticFile(src);

export const BeforeAfter: React.FC<BeforeAfterProps> = ({
  format = "blog-square",
  showSafeZones = false,
  kicker,
  title,
  subtitle,
  beforeLabel,
  afterLabel,
  beforeImage,
  afterImage,
  footer,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Sweep from 20% -> 82% -> 50% final split so the poster frame always shows both halves.
  const t1 = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 200, overshootClamping: true },
    durationInFrames: Math.round(durationInFrames * 0.38),
  });
  const t2Start = Math.round(durationInFrames * 0.48);
  const t2 = spring({
    frame: Math.max(0, frame - t2Start),
    fps,
    config: { damping: 200, overshootClamping: true },
    durationInFrames: Math.round(durationInFrames * 0.34),
  });

  const splitPct = Math.max(
    12,
    Math.min(88, 20 + t1 * 62 - t2 * 32),
  );
  const headerOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });

  const pill: React.CSSProperties = {
    position: "absolute",
    top: 16,
    padding: "6px 12px",
    borderRadius: 8,
    background: "rgba(16, 18, 21, 0.88)",
    border: `1px solid ${THEME.line}`,
    fontFamily: THEME.fontMono,
    fontSize: 20,
    fontWeight: 600,
    color: THEME.ink,
    zIndex: 5,
  };

  return (
    <FrameShell
      format={format}
      showSafeZones={showSafeZones}
      kicker={kicker}
      title={title}
      subtitle={subtitle}
      footer={footer}
      headerOpacity={headerOpacity}
      footerOpacity={1}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          minHeight: 320,
          background: THEME.surface,
          border: `1px solid ${THEME.line}`,
          borderRadius: 14,
          overflow: "hidden",
        }}
      >
        <Img
          src={resolveSrc(afterImage)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
          }}
        >
          <Img
            src={resolveSrc(beforeImage)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${splitPct}%`,
            width: 4,
            marginLeft: -2,
            background: THEME.accent,
            boxShadow: "0 0 12px rgba(0,0,0,0.65)",
            zIndex: 4,
          }}
        />

        <div style={{ ...pill, left: 16 }}>{beforeLabel}</div>
        <div style={{ ...pill, right: 16, borderColor: THEME.accent, color: THEME.accent }}>
          {afterLabel}
        </div>
      </div>
    </FrameShell>
  );
};
