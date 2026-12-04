"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { BoxContainer } from "@/components/ui/BoxContainer";
import { boxLoadingVariants, type BoxLoadingState } from "@/lib/boxLoadingVariants";

const cornerVariants = {
  diagonal: { Component: BoxContainer, corner: "diagonal" },
  dot: { Component: BoxContainer, corner: "dot" },
} as const;

function readDimension(value: string | null, fallback: number) {
  const parsed = Number(value);
  return value && Number.isFinite(parsed)
    ? Math.min(1200, Math.max(96, Math.round(parsed)))
    : fallback;
}

const inputClass =
  "w-full rounded-none border border-border bg-transparent px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";

export default function BoxExperiment() {
  const searchParams = useSearchParams();
  const corner = searchParams.get("corner") === "dot" ? "dot" : "diagonal";
  const size = searchParams.get("size") === "fixed" ? "fixed" : "fit";
  const width = readDimension(searchParams.get("width"), 360);
  const height = readDimension(searchParams.get("height"), 240);
  const loadingParam = searchParams.get("loading");
  const loading = loadingParam && Object.hasOwn(boxLoadingVariants, loadingParam)
    ? loadingParam as BoxLoadingState
    : "none";
  const [content, setContent] = useState("A box for anything.\nSame frame, a smaller canvas.");
  const variant = cornerVariants[corner];
  const Preview = variant.Component;

  function updateParams(values: Record<string, string>) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(values)) {
      url.searchParams.set(key, value);
    }
    window.history.replaceState(null, "", url);
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-10 py-16 font-sans text-foreground sm:px-16 sm:py-24">
      <header className="mb-12 border-b border-border pb-8">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">Experiments / 01</p>
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Box container</h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
          The global frame, sized for content. Explore the corners and the space inside.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="space-y-8" aria-label="Box controls">
          <fieldset className="space-y-1">
            <legend className="mb-3 text-sm font-medium">Loading state</legend>
            <label className="flex min-h-10 cursor-pointer items-center gap-3 text-sm">
              <input type="radio" name="loading" checked={loading === "none"} onChange={() => updateParams({ loading: "none" })} className="accent-foreground" />
              Idle
            </label>
            {Object.entries(boxLoadingVariants).map(([key, option], index) => (
              <label key={key} className="flex min-h-10 cursor-pointer items-center gap-3 text-sm">
                <input type="radio" name="loading" checked={loading === key} onChange={() => updateParams({ loading: key })} className="accent-foreground" />
                <span className="text-xs tabular-nums text-muted-foreground">0{index + 1}</span>
                {option.label}
              </label>
            ))}
            <p className="pt-2 text-xs leading-relaxed text-muted-foreground">
              {loading === "none" ? "Select a loading state, then try changing corners or sizing." : boxLoadingVariants[loading].description}
            </p>
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-sm font-medium">Corners</legend>
            <div className="flex border border-border">
              {(["diagonal", "dot"] as const).map((value) => (
                <label key={value} className="relative flex min-h-11 flex-1 cursor-pointer items-center justify-center text-sm">
                  <input
                    type="radio"
                    name="corner"
                    value={value}
                    checked={corner === value}
                    onChange={() => updateParams({ corner: value })}
                    className="peer sr-only"
                  />
                  <span className="absolute inset-0 peer-checked:bg-foreground/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-foreground" />
                  <span className="relative">{value === "diagonal" ? "Diagonal" : "Single dot"}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="mb-3 text-sm font-medium">Sizing</legend>
            {(["fit", "fixed"] as const).map((value) => (
              <label key={value} className="flex min-h-8 cursor-pointer items-center gap-3 text-sm">
                <input type="radio" name="size" value={value} checked={size === value} onChange={() => updateParams({ size: value })} className="accent-foreground" />
                {value === "fit" ? "Fit content" : "Fixed width & height"}
              </label>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {(["width", "height"] as const).map((dimension) => (
                <label key={dimension} className="space-y-2 text-xs text-muted-foreground">
                  <span>{dimension === "width" ? "Width" : "Height"} (px)</span>
                  <input
                    className={`${inputClass} disabled:opacity-40`}
                    key={dimension === "width" ? width : height}
                    type="number"
                    min="96"
                    max="1200"
                    step="1"
                    disabled={size === "fit"}
                    defaultValue={dimension === "width" ? width : height}
                    onBlur={(event) => {
                      const value = readDimension(event.target.value, dimension === "width" ? 360 : 240);
                      event.target.value = String(value);
                      updateParams({ [dimension]: String(value) });
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") event.currentTarget.blur();
                    }}
                  />
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block space-y-3">
            <span className="text-sm font-medium">Content</span>
            <textarea className={`${inputClass} min-h-32 resize-y leading-relaxed`} value={content} onChange={(event) => setContent(event.target.value)} />
          </label>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {size === "fit" ? "The box follows its content, including 32px of padding." : "Dimensions stay fixed. Extra content scrolls inside the box."}
          </p>
        </aside>

        <section className="min-w-0" aria-label="Box preview">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <h2 className="font-medium uppercase tracking-widest">Preview</h2>
            <span>{corner === "diagonal" ? "24px diagonal" : "3px dot"} / {size === "fit" ? "Content-sized" : `${width} × ${height}px`}</span>
          </div>
          <div className="grid min-h-[420px] items-center overflow-auto border border-dashed border-border/50 p-8 sm:p-12">
            <div className="mx-auto w-max p-1">
              <Preview corner={variant.corner} loading={loading} {...(size === "fixed" ? { size, width, height } : { size })}>
                <div className="whitespace-pre-wrap text-sm leading-7">{content}</div>
              </Preview>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
