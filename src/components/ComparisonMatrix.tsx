import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { COMPARISON_CRITERIA, type CriterionCategory } from '../data/versions';

type FilterMode = 'all' | CriterionCategory;

export function ComparisonMatrix() {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return COMPARISON_CRITERIA.filter((item) => {
      const matchesCategory = filter === 'all' || item.category === filter;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        item.principle.toLowerCase().includes(normalizedQuery) ||
        item.original.toLowerCase().includes(normalizedQuery) ||
        item.v1.toLowerCase().includes(normalizedQuery) ||
        item.v2.toLowerCase().includes(normalizedQuery) ||
        item.code.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, query]);

  return (
    <section
      id="heuristics-matrix"
      aria-labelledby="matrix-heading"
      className="py-12 border-t border-slate-200"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-orange-600 mb-1.5">
            Structured UX Audit
          </p>
          <h2
            id="matrix-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance"
          >
            Account Architecture &amp; Nielsen’s 10 Heuristics Matrix
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Compare how each prototype resolves core account workflows and applies Jakob Nielsen’s usability heuristics across the buyer journey.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div
            role="tablist"
            aria-label="Filter evaluation criteria"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Criteria (13)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'accounts'}
              onClick={() => setFilter('accounts')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                filter === 'accounts'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Intuitive Accounts (3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'nielsen'}
              onClick={() => setFilter('nielsen')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                filter === 'nielsen'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Nielsen Heuristics (10)
            </button>
          </div>

          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search heuristics..."
              aria-label="Search heuristics matrix"
              className="w-full sm:w-52 pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-600"
            />
          </div>
        </div>
      </div>

      {/* Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-700">
                <th scope="col" className="py-3.5 px-4 w-16 font-mono">
                  ID
                </th>
                <th scope="col" className="py-3.5 px-4 w-64">
                  Criterion
                </th>
                <th scope="col" className="py-3.5 px-4">
                  01. Original Replica
                </th>
                <th scope="col" className="py-3.5 px-4">
                  02. Version 1 (Accounts)
                </th>
                <th scope="col" className="py-3.5 px-4">
                  03. Version 2 (Heuristics)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 px-4 text-center text-slate-500">
                    No matching criteria found for “{query}”.{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setFilter('all');
                      }}
                      className="text-orange-600 hover:underline font-medium cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr
                    key={row.code}
                    className="hover:bg-slate-50/70 transition-colors align-top"
                  >
                    <td className="py-4 px-4 font-mono text-xs font-medium text-slate-500 tabular-nums">
                      {row.code}
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium text-slate-900">
                        {row.principle}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {row.categoryLabel}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-600 leading-relaxed">
                      {row.original}
                    </td>
                    <td className="py-4 px-4 text-slate-700 leading-relaxed">
                      {row.v1}
                    </td>
                    <td className="py-4 px-4 text-slate-900 leading-relaxed font-medium">
                      {row.v2}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
