import { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { UX_VERSIONS, type VersionId } from '../data/versions';

const STORAGE_KEY = 'shopee_ux_evaluator_notes_v1';

interface NotesState {
  original: string;
  v1: string;
  v2: string;
  winner: VersionId | '';
}

const DEFAULT_NOTES: NotesState = {
  original: '',
  v1: '',
  v2: '',
  winner: '',
};

export function EvaluatorNotes() {
  const [notes, setNotes] = useState<NotesState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_NOTES, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_NOTES;
  });

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage write errors
    }
  }, [notes]);

  const handleCopyMarkdown = async () => {
    const selectedWinner = UX_VERSIONS.find((v) => v.id === notes.winner);
    const markdown = [
      '# Shopee UI/UX Comparison Notes',
      '',
      `Preferred Iteration: ${selectedWinner ? selectedWinner.name : 'Not selected'}`,
      '',
      ...UX_VERSIONS.map(
        (v) =>
          `## ${v.name}\nURL: ${v.url}\nNotes: ${notes[v.id].trim() || 'No observations recorded.'}\n`
      ),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleClear = () => {
    setNotes(DEFAULT_NOTES);
  };

  const hasAnyContent =
    Boolean(notes.original.trim()) ||
    Boolean(notes.v1.trim()) ||
    Boolean(notes.v2.trim()) ||
    Boolean(notes.winner);

  return (
    <section
      id="evaluation-notes"
      aria-labelledby="notes-heading"
      className="py-12 border-t border-slate-200"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-orange-600 mb-1.5">
            Usability Testing Pad
          </p>
          <h2
            id="notes-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance"
          >
            Side-by-Side Evaluation Notes
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Record observations while interacting with all three live prototypes above. Notes save automatically in your browser and can be exported as Markdown.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {hasAnyContent && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Notes</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>Copied Markdown</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Markdown Report</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preferred Iteration Selector */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-slate-700">
          Preferred Version:
        </span>
        <div
          role="radiogroup"
          aria-label="Preferred iteration"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
        >
          {UX_VERSIONS.map((v) => {
            const active = notes.winner === v.id;
            return (
              <button
                key={v.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() =>
                  setNotes((prev) => ({
                    ...prev,
                    winner: prev.winner === v.id ? '' : v.id,
                  }))
                }
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                  active
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {v.index}. {v.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Notes Input Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {UX_VERSIONS.map((version) => (
          <div
            key={version.id}
            className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col gap-2"
          >
            <label
              htmlFor={`note-${version.id}`}
              className="flex items-baseline justify-between gap-2"
            >
              <span className="font-display text-sm font-semibold text-slate-900">
                <span className="font-mono text-orange-600 mr-1.5">
                  {version.index}.
                </span>
                {version.shortName}
              </span>
              <span className="text-xs text-slate-500">{version.focusLabel}</span>
            </label>
            <textarea
              id={`note-${version.id}`}
              rows={5}
              value={notes[version.id]}
              onChange={(e) =>
                setNotes((prev) => ({
                  ...prev,
                  [version.id]: e.target.value,
                }))
              }
              placeholder={`Observations on ${version.name}...`}
              className="w-full resize-y rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-orange-600 focus:outline-none"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
