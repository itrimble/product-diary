import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FrameShell } from "../FrameShell";
import { FormatId, isLandscapeFormat } from "../safeZones";
import { THEME } from "../theme";

export interface MilestoneStat {
  label: string;
  value: string;
}

export interface MilestoneCardProps {
  format?: FormatId;
  showSafeZones?: boolean;
  durationSeconds?: number;
  kicker: string;
  title: string;
  subtitle?: string;
  screenshot: string;
  stats: MilestoneStat[];
  footer: string;
}

const resolveSrc = (src: string) =>
  src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")
    ? src
    : staticFile(src);

export const MilestoneCard: React.FC<MilestoneCardProps> = ({
  format = "blog-square",
  showSafeZones = false,
  kicker,
  title,
  subtitle,
  screenshot,
  stats,
  footer,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const landscape = isLandscapeFormat(format);

  const imgProgress = spring({
    frame,
    fps,
    config: { damping: 200, overshootClamping: true },
    durationInFrames: 24,
  });
  const headerOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });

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
          display: "flex",
          flexDirection: landscape ? "row" : "column",
          gap: 20,
          height: "100%",
          minHeight: 0,
        }}
      >
        <div
          style={{
            flex: landscape ? "1 1 68%" : "1 1 auto",
            minHeight: 0,
            background: THEME.surface,
            border: `1px solid ${THEME.line}`,
            borderRadius: 14,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 12,
            opacity: imgProgress,
            transform: `translateY(${(1 - imgProgress) * 16}px)`,
          }}
        >
          <Img
            src={resolveSrc(screenshot)}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              borderRadius: 8,
            }}
          />
        </div>

        <div
          style={{
            flex: landscape ? "0 0 30%" : "0 0 auto",
            display: "grid",
            gridTemplateColumns: landscape
              ? "1fr"
              : `repeat(${Math.min(Math.max(stats.length, 1), 3)}, minmax(0, 1fr))`,
            gap: 12,
            alignContent: landscape ? "center" : "stretch",
          }}
        >
          {stats.slice(0, 4).map((s, idx) => {
            const st = spring({
              frame: Math.max(0, frame - (10 + idx * 8)),
              fps,
              config: { damping: 200, overshootClamping: true },
              durationInFrames: 18,
            });
            return (
              <div
                key={s.label}
                style={{
                  background: THEME.surface,
                  border: `1px solid ${THEME.line}`,
                  borderRadius: 12,
                  padding: "14px 16px",
                  opacity: st,
                  transform: `translateY(${(1 - st) * 10}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: THEME.fontMono,
                    fontSize: 18,
                    color: THEME.muted,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 30,
                    fontWeight: 800,
                    color: idx === 0 ? THEME.accent : THEME.ink,
                    lineHeight: 1.15,
                  }}
                >
                  {s.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </FrameShell>
  );
};
