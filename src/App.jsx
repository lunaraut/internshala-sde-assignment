import { AlertTriangle, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import FiltersPanel from './components/filters/FiltersPanel';
import InternshipList from './components/internship/InternshipList';
import Footer from './components/layout/Footer';
import MobileDrawer from './components/layout/MobileDrawer';
import Navbar from './components/layout/Navbar';
import SearchBar from './components/SearchBar';
import SortDropdown from './components/SortDropdown';
import {
  DEFAULT_FILTERS,
  useFilteredInternships,
} from './hooks/useFilteredInternships';
import { useInternships } from './hooks/useInternships';

export default function App() {
  const { items, loading, error, source } = useInternships();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState('relevance');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useFilteredInternships(items, filters, sort);
  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <div className="min-h-full flex flex-col">
      <Navbar onOpenMobileFilters={() => setDrawerOpen(true)} />

      {source === 'mock' && !loading && (
        <div className="bg-amber-50 border-b border-amber-100 text-amber-800 text-xs">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-start gap-2">
            <AlertTriangle size={14} className="mt-0.5 shrink-0" />
            <p>
              Showing sample data. The live Internshala API is unreachable from
              the browser (CORS / auth). Filtering and sorting are fully
              functional on the bundled dataset.
            </p>
          </div>
        </div>
      )}

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6">
          {/* Desktop sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-20">
              <FiltersPanel items={items} filters={filters} onChange={setFilters} />
            </div>
          </div>

          {/* Listings column */}
          <section className="space-y-4 min-w-0">
            <div className="flex items-end justify-between gap-3 flex-wrap">
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold text-ink">
                  {loading
                    ? 'Loading internships…'
                    : `${filtered.length} Total Internships`}
                </h1>
                <p className="text-xs text-ink-muted mt-0.5">
                  Latest internships, updated daily.
                </p>
              </div>
              <SortDropdown value={sort} onChange={setSort} />
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <SearchBar
                  value={filters.keyword}
                  onChange={(v) => setFilters((f) => ({ ...f, keyword: v }))}
                />
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 border border-gray-300 rounded-md text-sm text-ink hover:border-brand"
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
            </div>

            {error && !loading && (
              <div className="bg-red-50 border border-red-100 text-red-700 text-sm rounded-md p-3">
                Something went wrong loading internships.
              </div>
            )}

            <InternshipList
              items={filtered}
              loading={loading}
              onClearFilters={resetFilters}
            />
          </section>
        </div>
      </main>

      <Footer />

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filters"
      >
        <FiltersPanel items={items} filters={filters} onChange={setFilters} />
      </MobileDrawer>
    </div>
  );
}
