import React from "react";
import { Composition } from "remotion";
import { getPreset } from "./safeZones";
import { BeforeAfter, BeforeAfterProps } from "./templates/BeforeAfter";
import { MeasuredChart, MeasuredChartProps } from "./templates/MeasuredChart";
import { MilestoneCard, MilestoneCardProps } from "./templates/MilestoneCard";
import { GroupedCompare, GroupedCompareProps } from "./templates/GroupedCompare";
import { TelemetryTimeline, TelemetryTimelineProps } from "./templates/TelemetryTimeline";
import { CodeToAppShowcase, CodeToAppShowcaseProps } from "./templates/CodeToAppShowcase";
import { IterationReel, IterationReelProps } from "./templates/IterationReel";

const SAMPLE_CHART: MeasuredChartProps = {
  format: "blog-square",
  durationSeconds: 10,
  kicker: "Eternal Darkness · Trailer Cut",
  title: "Visual variety tripled by the sixth cut",
  bars: [
    { label: "Fourth cut", value: 19, max: 22, unit: "shots", note: "Across 5 distinct visuals (grader score: 96)" },
    { label: "Sixth cut", value: 15, max: 22, unit: "shots", note: "Across 11 distinct visuals (grader score: 80)", highlight: true },
    { label: "Steam Deck", value: 60.19, max: 65, unit: "Hz", decimals: 2, note: "Audio queue 1.0002x, zero throttles (1 Dec)" },
  ],
  footer: "Chart from measured results, not a screen recording · 1 Dec 2026 · grade_trailer.py & journalctl",
};

const SAMPLE_BEFORE_AFTER: BeforeAfterProps = {
  format: "blog-square",
  durationSeconds: 8,
  kicker: "Eternal Darkness · Upscaling",
  title: "480p native vs 1440p render lines",
  beforeLabel: "480p",
  afterLabel: "1440p",
  beforeImage: "",
  afterImage: "",
  footer: "Edited comparison of mansion bookcase frames · 1 Dec 2026",
};

const SAMPLE_MILESTONE: MilestoneCardProps = {
  format: "blog-square",
  durationSeconds: 7,
  kicker: "Product Diary · Milestone",
  title: "Link graph & voice upgrade shipped",
  screenshot: "",
  stats: [
    { label: "Unit tests", value: "23 / 23" },
    { label: "Broken links", value: "0" },
    { label: "Posts built", value: "255" },
  ],
  footer: "Captured 2 Dec 2026 · node --test tests/*.test.mjs & build.mjs",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MeasuredChart"
        component={MeasuredChart as unknown as React.FC<Record<string, unknown>>}
        width={1080}
        height={1080}
        fps={30}
        durationInFrames={300}
        defaultProps={SAMPLE_CHART as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const p = props as unknown as MeasuredChartProps;
          const preset = getPreset(p.format);
          const secs = Number(p.durationSeconds) > 0 ? Number(p.durationSeconds) : 10;
          return {
            width: preset.width,
            height: preset.height,
            fps: preset.fps,
            durationInFrames: Math.round(secs * preset.fps),
          };
        }}
      />
      <Composition
        id="BeforeAfter"
        component={BeforeAfter as unknown as React.FC<Record<string, unknown>>}
        width={1080}
        height={1080}
        fps={30}
        durationInFrames={240}
        defaultProps={SAMPLE_BEFORE_AFTER as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const p = props as unknown as BeforeAfterProps;
          const preset = getPreset(p.format);
          const secs = Number(p.durationSeconds) > 0 ? Number(p.durationSeconds) : 8;
          return {
            width: preset.width,
            height: preset.height,
            fps: preset.fps,
            durationInFrames: Math.round(secs * preset.fps),
          };
        }}
      />
      <Composition
        id="MilestoneCard"
        component={MilestoneCard as unknown as React.FC<Record<string, unknown>>}
        width={1080}
        height={1080}
        fps={30}
        durationInFrames={210}
        defaultProps={SAMPLE_MILESTONE as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const p = props as unknown as MilestoneCardProps;
          const preset = getPreset(p.format);
          const secs = Number(p.durationSeconds) > 0 ? Number(p.durationSeconds) : 7;
          return {
            width: preset.width,
            height: preset.height,
            fps: preset.fps,
            durationInFrames: Math.round(secs * preset.fps),
          };
        }}
      />
      <Composition
        id="GroupedCompare"
        component={GroupedCompare as unknown as React.FC<Record<string, unknown>>}
        width={1080}
        height={1080}
        fps={30}
        durationInFrames={300}
        defaultProps={{
          format: "blog-square",
          durationSeconds: 10,
          kicker: "AI Lab · Compare",
          title: "Vulkan vs ROCm throughput",
          seriesA: { label: "Vulkan", short: "VK" },
          seriesB: { label: "ROCm", short: "ROCm" },
          sections: [{ title: "Decode", unit: "tok/s", rows: [{ label: "Qwen3.8", a: 30.7, b: 27.3 }] }],
          footer: "Measured comparison · 2 Dec 2026",
        } as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const p = props as unknown as GroupedCompareProps;
          const preset = getPreset(p.format);
          const secs = Number(p.durationSeconds) > 0 ? Number(p.durationSeconds) : 10;
          return { width: preset.width, height: preset.height, fps: preset.fps, durationInFrames: Math.round(secs * preset.fps) };
        }}
      />
      <Composition
        id="TelemetryTimeline"
        component={TelemetryTimeline as unknown as React.FC<Record<string, unknown>>}
        width={1080}
        height={1080}
        fps={30}
        durationInFrames={240}
        defaultProps={{
          format: "blog-square",
          durationSeconds: 8,
          kicker: "Telemetry",
          title: "Measured wattage trace",
          unit: "W",
          points: [{ x: 0, y: 112 }, { x: 1, y: 121 }, { x: 2, y: 118 }],
          footer: "Measured telemetry",
        } as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const p = props as unknown as TelemetryTimelineProps;
          const preset = getPreset(p.format);
          const secs = Number(p.durationSeconds) > 0 ? Number(p.durationSeconds) : 8;
          return { width: preset.width, height: preset.height, fps: preset.fps, durationInFrames: Math.round(secs * preset.fps) };
        }}
      />
      <Composition
        id="CodeToAppShowcase"
        component={CodeToAppShowcase as unknown as React.FC<Record<string, unknown>>}
        width={1080}
        height={1080}
        fps={30}
        durationInFrames={240}
        defaultProps={{
          format: "blog-square",
          durationSeconds: 8,
          kicker: "Build Showcase",
          title: "From script to live app",
          commandOrSnippet: "$ node build.mjs",
          screenshot: "",
          footer: "Captured in repo",
        } as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const p = props as unknown as CodeToAppShowcaseProps;
          const preset = getPreset(p.format);
          const secs = Number(p.durationSeconds) > 0 ? Number(p.durationSeconds) : 8;
          return { width: preset.width, height: preset.height, fps: preset.fps, durationInFrames: Math.round(secs * preset.fps) };
        }}
      />
      <Composition
        id="IterationReel"
        component={IterationReel as unknown as React.FC<Record<string, unknown>>}
        width={1080}
        height={1080}
        fps={30}
        durationInFrames={300}
        defaultProps={{
          format: "blog-square",
          durationSeconds: 10,
          kicker: "Build Evolution",
          title: "Step-by-step iterations",
          frames: [{ date: "Nov 16", label: "Baseline", image: "" }, { date: "Dec 1", label: "Shipped", image: "" }],
          footer: "Captured across build dates",
        } as unknown as Record<string, unknown>}
        calculateMetadata={({ props }) => {
          const p = props as unknown as IterationReelProps;
          const preset = getPreset(p.format);
          const secs = Number(p.durationSeconds) > 0 ? Number(p.durationSeconds) : 10;
          return { width: preset.width, height: preset.height, fps: preset.fps, durationInFrames: Math.round(secs * preset.fps) };
        }}
      />
    </>
  );
};
