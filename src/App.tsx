import { useMemo, useState } from 'react';
import { Columns2, Columns3, ExternalLink, Monitor, Smartphone, Maximize } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { PreviewFrame, type ViewportPreset } from './components/PreviewFrame';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { EvaluatorNotes } from './components/EvaluatorNotes';
import { UX_VERSIONS, type VersionId } from './data/versions';

type LayoutMode = 'three' | 'two' | 'single';
type TwoUpPair = 'original-v1' | 'original-v2' | 'v1-v2';

export default function App() {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('three');
  const [twoUpPair, setTwoUpPair] = useState<TwoUpPair>('original-v2');
  const [focusedVersionId, setFocusedVersionId] = useState<VersionId>('v2');
  const [viewportPreset, setViewportPreset] = useState<ViewportPreset>('desktop-scaled');
  const [stageHeight, setStageHeight] = useState<number>(680);
  const [reloadToken, setReloadToken] = useState<number>(0);

  const handleReloadAll = () => {
    setReloadToken((prev) => prev + 1);
  };

  const visibleVersions = useMemo(() => {
    if (layoutMode === 'three') return UX_VERSIONS;
    if (layoutMode === 'single') {
      return UX_VERSIONS.filter((v) => v.id === focusedVersionId);
    }
    if (twoUpPair === 'original-v1') {
      return UX_VERSIONS.filter((v) => v.id === 'original' || v.id === 'v1');
    }
    if (twoUpPair === 'original-v2') {
      return UX_VERSIONS.filter((v) => v.id === 'original' || v.id === 'v2');
    }
    return UX_VERSIONS.filter((v) => v.id === 'v1' || v.id === 'v2');
  }, [layoutMode, twoUpPair, focusedVersionId]);

  const handleToggleFocus = (id: VersionId) => {
    if (layoutMode === 'single' && focusedVersionId === id) {
      setLayoutMode('three');
    } else {
      setFocusedVersionId(id);
      setLayoutMode('single');
    }
  };

  const handleFocusFromSummary = (id: VersionId) => {
    setFocusedVersionId(id);
    setLayoutMode('single');
    document.getElementById('live-stage')?.scrollIntoView({ behavior: 'smooth' });
  };

  const gridClass =
    layoutMode === 'three'
      ? 'grid-cols-1 lg:grid-cols-3'
      : layoutMode === 'two'
        ? 'grid-cols-1 lg:grid-cols-2'
        : 'grid-cols-1';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar onReloadAll={handleReloadAll} />

      <main className="flex-1 w-full max-w-[1680px] mx-auto px-4 sm:px-6 pt-8 pb-16">
        {/* Hero & Live Side-by-Side Stage */}
        <section id="live-stage" aria-labelledby="stage-heading" className="pb-12">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-6">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-slate-500 mb-2">
                <span>Shopee E-Commerce Redesign</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="text-orange-600">3-Version Live Comparison</span>
              </p>
              <h1
                id="stage-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance"
              >
                Side-by-Side UI/UX Iteration Hosting
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Interact directly with the baseline replica, the intuitive account architecture iteration, and the final Nielsen’s 10 heuristics refinement in parallel.
              </p>
            </div>

            {/* Quick direct external links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 shrink-0">
              {UX_VERSIONS.map((v) => (
                <a
                  key={v.id}
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-orange-600 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600 rounded"
                >
                  <span className="font-mono text-slate-400">{v.index}.</span>
                  <span>{v.shortName}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Workspace Stage Controls */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {/* Layout Mode Segmented Control */}
              <div
                role="group"
                aria-label="Comparison layout mode"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setLayoutMode('three')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    layoutMode === 'three'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Columns3 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>3-Up Side by Side</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('two')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    layoutMode === 'two'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>2-Up Diff</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('single')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    layoutMode === 'single'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Maximize className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Single Focus</span>
                </button>
              </div>

              {/* Sub-selectors for 2-Up or Single Focus */}
              {layoutMode === 'two' && (
                <div
                  role="group"
                  aria-label="Select two versions to compare"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  {(
                    [
                      { id: 'original-v1', label: 'Original vs V1' },
                      { id: 'original-v2', label: 'Original vs V2' },
                      { id: 'v1-v2', label: 'V1 vs V2' },
                    ] as const
                  ).map((pair) => (
                    <button
                      key={pair.id}
                      type="button"
                      onClick={() => setTwoUpPair(pair.id)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                        twoUpPair === pair.id
                          ? 'bg-orange-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {pair.label}
                    </button>
                  ))}
                </div>
              )}

              {layoutMode === 'single' && (
                <div
                  role="group"
                  aria-label="Select version to focus"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  {UX_VERSIONS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setFocusedVersionId(v.id)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                        focusedVersionId === v.id
                          ? 'bg-orange-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {v.index}. {v.shortName}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Viewport & Height Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Preview viewport width"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setViewportPreset('desktop-scaled')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    viewportPreset === 'desktop-scaled'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Desktop Fit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewportPreset('mobile')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    viewportPreset === 'mobile'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mobile 390px</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewportPreset('fluid')}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    viewportPreset === 'fluid'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Fluid 100%
                </button>
              </div>

              <div
                role="group"
                aria-label="Stage height"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setStageHeight(680)}
                  className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    stageHeight === 680
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  680px
                </button>
                <button
                  type="button"
                  onClick={() => setStageHeight(840)}
                  className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    stageHeight === 840
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  840px
                </button>
              </div>
            </div>
          </div>

          {/* Side-by-Side Live Iframe Grid */}
          <div className={`grid ${gridClass} gap-5 items-stretch`}>
            {visibleVersions.map((version) => (
              <PreviewFrame
                key={version.id}
                version={version}
                viewportPreset={viewportPreset}
                stageHeight={stageHeight}
                reloadToken={reloadToken}
                isFocused={layoutMode === 'single' && focusedVersionId === version.id}
                onToggleFocus={() => handleToggleFocus(version.id)}
              />
            ))}
          </div>
        </section>

        {/* Version Summary Breakdown (3 Columns Aligned) */}
        <section
          id="version-summary"
          aria-labelledby="summary-heading"
          className="py-12 border-t border-slate-200"
        >
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-medium text-orange-600 mb-1.5">
              Iteration Rationale
            </p>
            <h2
              id="summary-heading"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance"
            >
              Evolution Across the Three Releases
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              Each deployment isolates a distinct stage of usability refinement, moving from baseline replication to account clarity and full heuristic compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {UX_VERSIONS.map((version) => (
              <article
                key={version.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-2">
                    <span className="font-mono font-medium text-orange-600 tabular-nums">
                      Version {version.index}
                    </span>
                    <span>{version.focusLabel}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {version.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {version.summary}
                  </p>

                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <h4 className="text-xs font-semibold text-slate-900 mb-3">
                      Key UX Characteristics
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {version.keyChanges.map((change, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-slate-400 tabular-nums mt-0.5 shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="leading-relaxed">{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleFocusFromSummary(version.id)}
                    className="px-3.5 py-2 text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600"
                  >
                    Focus in Stage
                  </button>
                  <a
                    href={version.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-600 hover:text-orange-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-600 rounded"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Structured Heuristic Matrix */}
        <ComparisonMatrix />

        {/* Persistent Evaluation Notes */}
        <EvaluatorNotes />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Shopee UI/UX Comparison Host · Original Replica, Version 1 (Intuitive Accounts), Version 2 (Nielsen’s 10 Heuristics)
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {UX_VERSIONS.map((v) => (
              <a
                key={v.id}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap"
              >
                {v.shortName}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
