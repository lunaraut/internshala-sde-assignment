import { SearchX } from 'lucide-react';
import InternshipCard from './InternshipCard';
import InternshipSkeleton from './InternshipSkeleton';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';

export default function InternshipList({ items, loading, onClearFilters }) {
  const { visible, hasMore, sentinelRef } = useInfiniteScroll(items, 10);

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <InternshipSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-10 text-center space-y-3">
        <SearchX className="mx-auto text-ink-subtle" size={36} />
        <p className="text-ink font-medium">No internships match your filters</p>
        <p className="text-sm text-ink-muted">Try adjusting or clearing filters to see more results.</p>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-sm text-brand hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {visible.map((item) => (
        <InternshipCard key={item.id} item={item} />
      ))}
      {hasMore && (
        <div ref={sentinelRef} className="py-6 text-center text-sm text-ink-subtle">
          Loading more internships…
        </div>
      )}
      {!hasMore && (
        <p className="py-4 text-center text-xs text-ink-subtle">
          You&rsquo;ve reached the end of the list.
        </p>
      )}
    </div>
  );
}
