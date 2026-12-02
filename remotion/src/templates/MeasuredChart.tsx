import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FrameShell } from "../FrameShell";
import { FormatId, isVerticalFormat } from "../safeZones";
import { THEME } from "../theme";

export interface MeasuredBar {
  label: string;
  value: number;
  max: number;
  unit: string;
  note?: string;
  decimals?: number;
  highlight?: boolean;
}

export interface MeasuredChartProps {
  format?: FormatId;
  showSafeZones?: boolean;
  durationSeconds?: number;
  kicker: string;
  title: string;
  subtitle?: string;
  bars: MeasuredBar[];
  footer: string;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const MeasuredChart: React.FC<MeasuredChartProps> = ({
  format = "blog-square",
  showSafeZones = false,
  kicker,
  title,
  subtitle,
  bars,
  footer,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const vertical = isVerticalFormat(format);

  const count = Math.max(bars.length, 1);
  const tailFrames = Math.round(fps * 1.4);
  const per = Math.max(Math.floor((durationInFrames - tailFrames) / count), fps);
  const active = Math.min(count - 1, Math.floor(frame / per));
  const inBar = frame - active * per;

  const headerOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const footerStart = Math.max(0, count * per - Math.round(fps * 0.5));
  const footerOpacity = interpolate(frame, [footerStart, footerStart + 18], [0.25, 1], {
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
      headerOpacity={headerOpacity}
      footerOpacity={footerOpacity}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: vertical ? 44 : count > 3 ? 22 : 34,
        }}
      >
        {bars.map((bar, i) => {
          const started = frame >= i * per;
          const elapsed = started ? (i === active ? inBar : per) : 0;
          const rawSpring = started
            ? spring({
                frame: elapsed,
                fps,
                config: { damping: 200, overshootClamping: true },
                durationInFrames: 24,
              })
            : 0;
          const t = clamp01(rawSpring);
          const ratio = bar.max > 0 ? clamp01(bar.value / bar.max) : 0;
          const dec =
            typeof bar.decimals === "number"
              ? bar.decimals
              : Number.isInteger(bar.value)
                ? 0
                : 2;
          const shown = Math.min(bar.value, t * bar.value).toFixed(dec);
          const isCurrent = i === active && frame < count * per;
          const barColor = bar.highlight ? THEME.accent : THEME.data;

          return (
            <div
              key={bar.label}
              style={{
                opacity: started ? (isCurrent || frame >= count * per ? 1 : 0.72) : 0.18,
                padding: vertical ? "20px 24px" : "16px 22px",
                background: THEME.surface,
                border: `1px solid ${isCurrent ? THEME.line : "rgba(42, 47, 55, 0.7)"}`,
                borderRadius: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: THEME.fontMono,
                    fontSize: vertical ? 24 : 22,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: THEME.muted,
                  }}
                >
                  {bar.label}
                </div>
                <div
                  style={{
                    fontSize: vertical ? 54 : 48,
                    fontWeight: 800,
                    fontVariantNumeric: "tabular-nums",
                    color: THEME.ink,
                    whiteSpace: "nowrap",
                  }}
                >
                  {shown}
                  <span
                    style={{
                      fontSize: vertical ? 24 : 22,
                      fontWeight: 600,
                      color: THEME.muted,
                      marginLeft: 10,
                    }}
                  >
                    {bar.unit}
                  </span>
                </div>
              </div>

              <div
                style={{
                  height: 12,
                  background: THEME.surfaceAlt,
                  marginTop: 14,
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${t * ratio * 100}%`,
                    background: barColor,
                    borderRadius: 999,
                  }}
                />
              </div>

              {bar.note ? (
                <div
                  style={{
                    fontSize: vertical ? 24 : 21,
                    color: THEME.muted,
                    marginTop: 10,
                    lineHeight: 1.35,
                  }}
                >
                  {bar.note}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </FrameShell>
  );
};
