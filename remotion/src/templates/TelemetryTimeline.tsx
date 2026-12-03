import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FrameShell } from "../FrameShell";
import { FormatId } from "../safeZones";
import { THEME } from "../theme";

export interface TelemetryPoint {
  x: number;
  y: number;
  label?: string;
}

export interface TelemetryTimelineProps {
  format?: FormatId;
  showSafeZones?: boolean;
  durationSeconds?: number;
  kicker: string;
  title: string;
  subtitle?: string;
  unit?: string;
  points: TelemetryPoint[];
  footer: string;
}

export const TelemetryTimeline: React.FC<TelemetryTimelineProps> = ({
  format = "blog-square",
  showSafeZones = false,
  kicker,
  title,
  subtitle,
  unit = "",
  points = [],
  footer,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const pts = points.length ? points : [{ x: 0, y: 0 }, { x: 1, y: 1 }];
  const ys = pts.map((p) => Number(p.y) || 0);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys, minY + 1);
  const spanY = maxY - minY || 1;
  const W = 860;
  const H = 360;
  const pad = 28;

  const progress = interpolate(frame, [6, Math.max(12, durationInFrames - 18)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const countShown = Math.max(1, Math.round(progress * (pts.length - 1)) + 1);
  const visible = pts.slice(0, countShown);
  const coords = visible.map((p, idx) => {
    const px = pad + (idx / Math.max(1, pts.length - 1)) * (W - pad * 2);
    const py = pad + (H - pad * 2) - (((Number(p.y) || 0) - minY) / spanY) * (H - pad * 2);
    return { px, py, val: Number(p.y) || 0, label: p.label };
  });
  const poly = coords.map((c) => `${c.px.toFixed(1)},${c.py.toFixed(1)}`).join(" ");
  const latest = coords[coords.length - 1] || { px: pad, py: H / 2, val: 0 };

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
          background: THEME.surface,
          border: `1px solid ${THEME.line}`,
          borderRadius: 14,
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: THEME.fontMono, fontSize: 22 }}>
          <span style={{ color: THEME.muted }}>CURRENT SAMPLE</span>
          <span style={{ color: THEME.data, fontWeight: 700 }}>
            {latest.val.toFixed(1)} {unit}
          </span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }}>
          <line x1={pad} y1={pad} x2={W - pad} y2={pad} stroke={THEME.line} strokeDasharray="4 4" />
          <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke={THEME.line} strokeDasharray="4 4" />
          {poly ? (
            <polyline
              fill="none"
              stroke={THEME.data}
              strokeWidth={4}
              strokeLinejoin="round"
              strokeLinecap="round"
              points={poly}
            />
          ) : null}
          <circle cx={latest.px} cy={latest.py} r={8} fill={THEME.accent} />
        </svg>
      </div>
    </FrameShell>
  );
};
