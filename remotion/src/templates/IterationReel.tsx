import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FrameShell } from "../FrameShell";
import { FormatId } from "../safeZones";
import { THEME } from "../theme";

export interface IterationFrame {
  date: string;
  label: string;
  note?: string;
  image: string;
}

export interface IterationReelProps {
  format?: FormatId;
  showSafeZones?: boolean;
  durationSeconds?: number;
  kicker: string;
  title: string;
  subtitle?: string;
  frames: IterationFrame[];
  footer: string;
}

const resolveSrc = (src: string) =>
  src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")
    ? src
    : staticFile(src);

export const IterationReel: React.FC<IterationReelProps> = ({
  format = "blog-square",
  showSafeZones = false,
  kicker,
  title,
  subtitle,
  frames = [],
  footer,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const items = frames.length ? frames : [{ date: "Day 1", label: "Baseline", image: "" }];
  const count = items.length;
  const per = Math.max(Math.floor(durationInFrames / count), fps);
  const activeIdx = Math.min(count - 1, Math.floor(frame / per));
  const inSlice = frame - activeIdx * per;
  const fadeIn = interpolate(inSlice, [0, 10], [0.25, 1], { extrapolateRight: "clamp" });
  const active = items[activeIdx];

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
      <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1, minHeight: 0 }}>
        <div
          style={{
            position: "relative",
            flex: 1,
            minHeight: 300,
            background: THEME.surface,
            border: `1px solid ${THEME.line}`,
            borderRadius: 14,
            overflow: "hidden",
            opacity: fadeIn,
          }}
        >
          {active.image ? (
            <Img
              src={resolveSrc(active.image)}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          ) : null}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              display: "flex",
              gap: 10,
              alignItems: "center",
              background: "rgba(16, 18, 21, 0.9)",
              border: `1px solid ${THEME.accent}`,
              borderRadius: 999,
              padding: "6px 14px",
              fontFamily: THEME.fontMono,
              fontSize: 18,
            }}
          >
            <span style={{ color: THEME.accent, fontWeight: 700 }}>{active.date}</span>
            <span style={{ color: THEME.ink }}>{active.label}</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {items.map((it, idx) => {
            const isCur = idx === activeIdx;
            const past = idx < activeIdx;
            return (
              <div
                key={`${idx}-${it.date}`}
                style={{
                  flex: 1,
                  padding: "8px 10px",
                  borderRadius: 8,
                  background: isCur ? THEME.surfaceAlt : THEME.surface,
                  border: `1px solid ${isCur ? THEME.accent : past ? THEME.data : THEME.line}`,
                  fontFamily: THEME.fontMono,
                  fontSize: 14,
                  color: isCur ? THEME.ink : THEME.muted,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                }}
              >
                {it.date}
              </div>
            );
          })}
        </div>
      </div>
    </FrameShell>
  );
};
