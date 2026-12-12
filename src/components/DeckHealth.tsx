import React, { useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';
import { DeckData } from '../types/schema';

interface DeckHealthProps {
  deck: DeckData;
  onRefresh: () => void;
  canExport: boolean;
}

export const DeckHealth: React.FC<DeckHealthProps> = ({ deck, onRefresh, canExport }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const { stats } = deck;
  const share = (count: number) => `${(count / (stats.total_entries || 1)) * 100}%`;

  const handleExport = async () => {
    setIsExporting(true);
    setExportMessage(null);
    try {
      const res = await fetch('/api/export', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setExportMessage(data.message || 'PWA distribution package generated!');
      } else {
        setExportMessage(`Export error: ${data.detail || 'Failed'}`);
      }
    } catch {
      setExportMessage('Export failed. Check backend connection.');
    } finally {
      setIsExporting(false);
    }
  };

  const figures = [
    ['Total cards', stats.total_entries],
    ['Verified audio', `${stats.verified_count} (${stats.coverage_percentage}%)`],
    ['Pending audio', stats.pending_count],
    ['Needs review', stats.needs_review_count],
  ];

  return (
    <section className="glass-panel p-5 rounded-2xl border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-white">Deck health</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reload
          </button>
          {canExport && (
            <button
              type="button"
              onClick={handleExport}
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              {isExporting ? 'Exporting...' : 'Export PWA'}
            </button>
          )}
        </div>
      </div>

      {exportMessage && (
        <p role="status" className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs">
          {exportMessage}
        </p>
      )}

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {figures.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-slate-400">{label}</dt>
            <dd className="text-lg font-bold text-white">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden flex">
        <div className="h-full bg-emerald-500" style={{ width: share(stats.verified_count) }} />
        <div className="h-full bg-amber-500" style={{ width: share(stats.pending_count) }} />
        <div className="h-full bg-rose-500" style={{ width: share(stats.needs_review_count) }} />
      </div>
    </section>
  );
};
