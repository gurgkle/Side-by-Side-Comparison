import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Maximize2, Minimize2, RotateCw } from 'lucide-react';
import type { UxVersion } from '../data/versions';

export type ViewportPreset = 'desktop-scaled' | 'mobile' | 'fluid';

interface PreviewFrameProps {
  version: UxVersion;
  viewportPreset: ViewportPreset;
  stageHeight: number;
  reloadToken: number;
  isFocused: boolean;
  onToggleFocus: () => void;
}

export function PreviewFrame({
  version,
  viewportPreset,
  stageHeight,
  reloadToken,
  isFocused,
  onToggleFocus,
}: PreviewFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(480);
  const [localReloadCount, setLocalReloadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const combinedKey = `${version.id}-${reloadToken}-${localReloadCount}`;

  useEffect(() => {
    setIsLoading(true);
  }, [combinedKey]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setContainerWidth(rect.width);
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Calculate dimensions and scale cleanly based on preset
  const targetWidth =
    viewportPreset === 'desktop-scaled'
      ? 1280
      : viewportPreset === 'mobile'
        ? 390
        : containerWidth;

  const availableWidth =
    viewportPreset === 'mobile' ? Math.max(260, containerWidth - 24) : containerWidth;

  const scale =
    viewportPreset === 'fluid'
      ? 1
      : Math.min(1, availableWidth / targetWidth);

  const frameViewportHeight =
    viewportPreset === 'mobile' ? stageHeight - 24 : stageHeight;

  const scaledInnerWidth = targetWidth;
  const scaledInnerHeight = Math.round(frameViewportHeight / scale);

  const handleReload = () => {
    setLocalReloadCount((c) => c + 1);
  };

  return (
    <article
      className="flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden"
      aria-label={`${version.name} live preview`}
    >
      {/* Column Header */}
      <div className="px-4 py-3 border-b border-slate-200 bg-white flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xs font-medium text-orange-600 tabular-nums shrink-0">
              {version.index}.
            </span>
            <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 truncate">
              {version.name}
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 truncate">
            <span>{version.focusLabel}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span className="font-mono">{version.domainHost}</span>
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleReload}
            title={`Reload ${version.shortName}`}
            aria-label={`Reload ${version.name}`}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600"
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onToggleFocus}
            title={isFocused ? 'Return to comparison view' : `Focus on ${version.shortName}`}
            aria-label={isFocused ? 'Exit focus view' : `Focus on ${version.name}`}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600"
          >
            {isFocused ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <a
            href={version.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`Open ${version.name} in a new tab`}
            aria-label={`Open ${version.name} in new tab`}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-orange-600 hover:bg-orange-50/70 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600"
          >
            <span>Open</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Iframe Viewport */}
      <div
        ref={containerRef}
        style={{ height: `${stageHeight}px` }}
        className={`relative w-full overflow-hidden ${
          viewportPreset === 'mobile'
            ? 'bg-slate-100 flex items-center justify-center p-3'
            : 'bg-slate-50'
        }`}
      >
        {isLoading && (
          <div
            aria-live="polite"
            className="absolute inset-0 z-10 bg-white/90 flex flex-col items-center justify-center gap-2 p-6 text-center pointer-events-none"
          >
            <div className="w-6 h-6 border-2 border-slate-200 border-t-orange-600 rounded-full animate-spin" />
            <p className="text-xs font-medium text-slate-600">
              Loading {version.shortName} preview...
            </p>
          </div>
        )}

        {viewportPreset === 'fluid' ? (
          <iframe
            key={combinedKey}
            src={version.url}
            title={`${version.name} interactive prototype`}
            onLoad={() => setIsLoading(false)}
            className="w-full h-full border-0 bg-white"
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div
            style={{
              width: `${Math.round(targetWidth * scale)}px`,
              height: `${frameViewportHeight}px`,
            }}
            className={
              viewportPreset === 'mobile'
                ? 'relative bg-white border border-slate-300 rounded-lg overflow-hidden shadow-xs'
                : 'relative bg-white overflow-hidden'
            }
          >
            <iframe
              key={combinedKey}
              src={version.url}
              title={`${version.name} interactive prototype`}
              onLoad={() => setIsLoading(false)}
              style={{
                width: `${scaledInnerWidth}px`,
                height: `${scaledInnerHeight}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
              className="border-0 bg-white"
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>

      {/* Clean Footer Metadata Strip */}
      <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-4 text-xs text-slate-500">
        <span className="truncate">{version.targetTask}</span>
        <span className="font-mono tabular-nums shrink-0 text-slate-400">
          {viewportPreset === 'fluid'
            ? `${Math.round(containerWidth)}px`
            : `${targetWidth}px · ${Math.round(scale * 100)}%`}
        </span>
      </div>
    </article>
  );
}
