import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FrameShell } from "../FrameShell";
import { FormatId, isVerticalFormat } from "../safeZones";
import { THEME } from "../theme";

export interface CompareRow {
  label: string;
  note?: string;
  a: number;
  b: number;
  decimals?: number;
  delta?: string;
}

export interface CompareSection {
  title: string;
  unit: string;
  max?: number;
  rows: CompareRow[];
}

export interface GroupedCompareProps {
  format?: FormatId;
  showSafeZones?: boolean;
  durationSeconds?: number;
  kicker: string;
  title: string;
  subtitle?: string;
  seriesA: { label: string; short?: string; color?: string };
  seriesB: { label: string; short?: string; color?: string };
  sections: CompareSection[];
  footer: string;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const GroupedCompare: React.FC<GroupedCompareProps> = ({
  format = "blog-square",
  showSafeZones = false,
  kicker,
  title,
  subtitle,
  seriesA,
  seriesB,
  sections,
  footer,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const vertical = isVerticalFormat(format);

  const count = Math.max(sections.length, 1);
  const per = Math.max(Math.floor(durationInFrames / count), fps);
  const secIdx = Math.min(count - 1, Math.floor(frame / per));
  const inSec = frame - secIdx * per;
  const activeSec = sections[secIdx] || sections[0];
  const rows = activeSec?.rows || [];
  const maxVal = Math.max(
    1,
    Number(activeSec?.max) || 0,
    ...rows.flatMap((r) => [Number(r.a) || 0, Number(r.b) || 0]),
  );

  const headerOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const colorA = seriesA?.color || THEME.data;
  const colorB = seriesB?.color || THEME.accent;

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
      <div style={{ display: "flex", flexDirection: "column", gap: vertical ? 24 : 18 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ fontSize: vertical ? 28 : 24, fontWeight: 700, color: THEME.ink }}>
            {activeSec?.title}
          </div>
          <div style={{ display: "flex", gap: 18, fontFamily: THEME.fontMono, fontSize: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 14, height: 14, borderRadius: 3, background: colorA }} />
              {seriesA?.label}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 14, height: 14, borderRadius: 3, background: colorB }} />
              {seriesB?.label}
            </span>
          </div>
        </div>

        {rows.map((r, i) => {
          const grow = clamp01(
            spring({
              frame: Math.max(0, inSec - i * 8),
              fps,
              config: { damping: 200, overshootClamping: true },
              durationInFrames: 28,
            }),
          );
          const dec = typeof r.decimals === "number" ? r.decimals : 1;
          const pctDiff = r.b > 0 ? ((r.a - r.b) / r.b) * 100 : 0;
          const dLabel = r.delta || `${pctDiff >= 0 ? "+" : ""}${pctDiff.toFixed(0)}%`;

          return (
            <div
              key={`${secIdx}-${r.label}`}
              style={{
                background: THEME.surface,
                border: `1px solid ${THEME.line}`,
                borderRadius: 12,
                padding: vertical ? "18px 20px" : "14px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                <div>
                  <span style={{ fontSize: vertical ? 26 : 22, fontWeight: 700, color: THEME.ink }}>{r.label}</span>
                  {r.note ? (
                    <span style={{ marginLeft: 12, fontFamily: THEME.fontMono, fontSize: 16, color: THEME.muted }}>
                      {r.note}
                    </span>
                  ) : null}
                </div>
                <span
                  style={{
                    fontFamily: THEME.fontMono,
                    fontSize: 18,
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: 999,
                    background: THEME.surfaceAlt,
                    color: pctDiff >= 0 ? "#7ee2b8" : THEME.accent,
                    border: `1px solid ${pctDiff >= 0 ? "#7ee2b8" : THEME.accent}`,
                  }}
                >
                  {dLabel}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 64, fontFamily: THEME.fontMono, fontSize: 16, color: colorA }}>
                  {seriesA?.short || "A"}
                </span>
                <div style={{ flex: 1, height: 14, background: THEME.surfaceAlt, borderRadius: 999, overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${clamp01((r.a / maxVal) * grow) * 100}%`,
                      background: colorA,
                      borderRadius: 999,
                    }}
                  />
                </div>
                <span style={{ width: 125, textAlign: "right", fontFamily: THEME.fontMono, fontSize: 20, fontWeight: 700 }}>
                  {(r.a * grow).toFixed(dec)} {activeSec?.unit}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 64, fontFamily: THEME.fontMono, fontSize: 16, color: colorB }}>
                  {seriesB?.short || "B"}
                </span>
                <div style={{ flex: 1, height: 14, background: THEME.surfaceAlt, borderRadius: 999, overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${clamp01((r.b / maxVal) * grow) * 100}%`,
                      background: colorB,
                      borderRadius: 999,
                    }}
                  />
                </div>
                <span style={{ width: 125, textAlign: "right", fontFamily: THEME.fontMono, fontSize: 20, fontWeight: 700 }}>
                  {(r.b * grow).toFixed(dec)} {activeSec?.unit}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </FrameShell>
  );
};
