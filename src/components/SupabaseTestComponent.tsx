import React, { useState, useEffect } from 'react';
import { Database, CheckCircle2, AlertTriangle, RefreshCw, Plus, Trash2, Send, Terminal, Sparkles, ExternalLink } from 'lucide-react';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabaseClient';

export interface TestItem {
  id?: string | number;
  title: string;
  content?: string;
  created_at?: string;
}

export const SupabaseTestComponent: React.FC = () => {
  const [items, setItems] = useState<TestItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form input state
  const [newTitle, setNewTitle] = useState<string>('');
  const [newContent, setNewContent] = useState<string>('');

  const supabase = getSupabaseClient();

  // Fetch items from hypothetical `test_table`
  const fetchTestItems = async () => {
    if (!supabase) {
      setError('Supabase client is not initialized. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('test_table')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) {
        if (fetchError.code === '42P01' || fetchError.message?.includes('does not exist')) {
          setError('Table "test_table" was not found in Supabase. Run the SQL query shown above in your Supabase SQL Editor to create it.');
        } else if (fetchError.code === 'PGRST301' || fetchError.message?.includes('JWT')) {
          setError('Supabase authentication failed. Please check that VITE_SUPABASE_ANON_KEY is correct.');
        } else {
          setError(fetchError.message || 'Could not fetch data from Supabase. Ensure table exists and RLS allows access.');
        }
        return;
      }

      setItems(data || []);
      setSuccessMsg('Successfully connected and fetched data from test_table!');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch items from test_table.');
    } finally {
      setLoading(false);
    }
  };

  // Insert item into `test_table`
  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    if (!supabase) {
      setError('Supabase credentials missing in .env file.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        title: newTitle.trim(),
        content: newContent.trim() || 'Sample payload created from integration test component',
      };

      const { data, error: insertError } = await supabase
        .from('test_table')
        .insert([payload])
        .select();

      if (insertError) {
        if (insertError.code === '42P01' || insertError.message?.includes('does not exist')) {
          setError('Table "test_table" does not exist in Supabase yet. Run the SQL script above to create it.');
        } else if (insertError.code === '42501') {
          setError('Row Level Security (RLS) blocked the insert. Run the CREATE POLICY script above in Supabase.');
        } else {
          setError(insertError.message || 'Failed to insert row. Check schema and permissions.');
        }
        return;
      }

      setSuccessMsg('Successfully written new row to Supabase test_table! ✨');
      setTimeout(() => setSuccessMsg(null), 4000);

      setNewTitle('');
      setNewContent('');

      // Refresh item list
      if (data && data.length > 0) {
        setItems((prev) => [data[0], ...prev]);
      } else {
        await fetchTestItems();
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to insert row into Supabase.');
    } finally {
      setSubmitting(false);
    }
  };

  // Delete item from `test_table`
  const handleDeleteItem = async (id: string | number) => {
    if (!supabase) return;

    try {
      const { error: deleteError } = await supabase
        .from('test_table')
        .delete()
        .eq('id', id);

      if (deleteError) {
        setError(deleteError.message || 'Failed to delete item from test_table.');
        return;
      }

      setItems((prev) => prev.filter((item) => item.id !== id));
      setSuccessMsg('Item deleted from test_table.');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      setError(err?.message || 'Failed to delete item.');
    }
  };

  useEffect(() => {
    if (isSupabaseConfigured) {
      fetchTestItems();
    }
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-6 rounded-3xl bg-[#180b15] border border-pink-500/30 text-stone-100 shadow-2xl space-y-6 my-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-pink-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-stone-950 shadow-lg">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-100 flex items-center gap-2">
              Supabase Integration Test Studio
            </h3>
            <p className="text-xs text-stone-400">
              Verify live cloud database connection & CRUD operations
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-2">
          {isSupabaseConfigured ? (
            <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Connected</span>
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/50 text-amber-300 text-xs font-semibold flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>Needs Env Setup</span>
            </span>
          )}
        </div>
      </div>

      {/* Configuration Status Notice */}
      {!isSupabaseConfigured && (
        <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-950/20 text-amber-200 text-xs space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-300 mb-1">
                Supabase Environment Credentials Needed
              </p>
              <p className="leading-relaxed text-amber-200/90">
                To link your Supabase database, update your <code className="bg-black/40 px-1.5 py-0.5 rounded text-amber-300">.env</code> file with your Project URL and Anon Key:
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/60 font-mono text-[11px] text-emerald-400 overflow-x-auto space-y-1 border border-amber-900/40">
            <p>VITE_SUPABASE_URL="https://your-project-ref.supabase.co"</p>
            <p>VITE_SUPABASE_ANON_KEY="your-anon-key-here"</p>
          </div>
        </div>
      )}

      {/* SQL Table Creation Code Snippet Accordion / Banner */}
      <div className="p-4 rounded-2xl border border-pink-500/20 bg-pink-950/20 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-pink-300">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>Supabase SQL Setup for <code className="text-amber-300 font-mono">test_table</code></span>
          </span>
          <span className="text-[10px] text-stone-400 font-normal">Copy & run in Supabase SQL Editor</span>
        </div>
        <pre className="p-3 rounded-xl bg-black/70 font-mono text-[11px] text-emerald-300 overflow-x-auto leading-relaxed border border-pink-900/40">
{`CREATE TABLE IF NOT EXISTS test_table (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS) & allow anonymous reads/inserts for test
ALTER TABLE test_table ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select" ON test_table FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON test_table FOR INSERT WITH CHECK (true);`}
        </pre>
      </div>

      {/* Notifications */}
      {error && (
        <div className="p-3.5 rounded-xl border border-rose-500/40 bg-rose-950/40 text-rose-200 text-xs flex items-center justify-between gap-2 animate-in fade-in">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-stone-400 hover:text-white text-xs underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {successMsg && (
        <div className="p-3.5 rounded-xl border border-emerald-500/40 bg-emerald-950/40 text-emerald-200 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Read/Write Form */}
      <form onSubmit={handleAddItem} className="space-y-3 p-4 rounded-2xl bg-black/30 border border-pink-500/20">
        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5" />
          <span>Insert Test Record into Cloud Database</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Record Title (e.g. Test Connection ✨)"
            required
            className="px-3.5 py-2 rounded-xl border border-pink-500/30 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none"
          />

          <input
            type="text"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Optional Content / Message"
            className="px-3.5 py-2 rounded-xl border border-pink-500/30 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            type="submit"
            disabled={submitting || !newTitle.trim() || !isSupabaseConfigured}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 disabled:opacity-50 hover:scale-105 active:scale-95 transition-transform"
          >
            {submitting ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Inserting...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Send to Supabase</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={fetchTestItems}
            disabled={loading || !isSupabaseConfigured}
            className="px-3.5 py-2 rounded-xl border border-pink-500/30 bg-pink-950/30 text-pink-200 text-xs font-medium hover:bg-pink-900/40 transition-colors flex items-center gap-1.5 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Table Data</span>
          </button>
        </div>
      </form>

      {/* Results List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-pink-300">
            Live Items in <code className="text-amber-300">test_table</code> ({items.length})
          </h4>
          {loading && <span className="text-xs text-amber-400 animate-pulse">Querying database...</span>}
        </div>

        {items.length === 0 ? (
          <div className="p-8 text-center rounded-2xl border border-dashed border-pink-500/20 bg-pink-950/10 text-stone-400 text-xs space-y-1">
            <p className="font-semibold text-stone-300">No records found in test_table</p>
            <p className="text-[11px]">Add a record above or verify your table name & RLS policies in Supabase.</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {items.map((item, idx) => (
              <div
                key={item.id || idx}
                className="p-3 rounded-xl border border-pink-500/20 bg-[#12070e] flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5 min-w-0">
                  <p className="font-bold text-stone-100 truncate flex items-center gap-2">
                    <span>{item.title}</span>
                    {item.id && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-pink-950 text-pink-300 border border-pink-800/40">
                        ID: {item.id}
                      </span>
                    )}
                  </p>
                  {item.content && (
                    <p className="text-stone-300 text-[11px] truncate">{item.content}</p>
                  )}
                  {item.created_at && (
                    <p className="text-[10px] text-stone-500">
                      {new Date(item.created_at).toLocaleString()}
                    </p>
                  )}
                </div>

                {item.id && (
                  <button
                    onClick={() => handleDeleteItem(item.id!)}
                    className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/50 transition-colors shrink-0"
                    title="Delete record from Supabase"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
