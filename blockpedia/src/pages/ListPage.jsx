import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getAll } from "../services/api";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import SelectBox from "../components/SelectBox";
import EntryCard from "../components/EntryCard";
import { EmptyState, ErrorBox, Loader } from "../components/StatusViews";

const PAGE_SIZE = 24;
const ALL = "all";

/**
 * Generic listing page used for Mobs, Blocks, Items, Biomes and Structures.
 * Search text, filters and sort order are kept in the URL (?q=zombie&behavior=Hostile),
 * so a filtered list can be shared or bookmarked.
 */
export default function ListPage({ category }) {
  const { data, loading, error, reload } = useFetch((signal) => getAll(category.key, signal), [category.key]);
  const [searchParams, setSearchParams] = useSearchParams();

  // Search box has its own state; the URL is updated a moment after typing stops
  const [searchText, setSearchText] = useState(searchParams.get("q") || "");
  const debouncedSearch = useDebounce(searchText);
  const sortKey = searchParams.get("sort") || category.sorts[0].key;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Writes one value into the URL (or removes it when it is the default)
  function updateParam(key, value, defaultValue = ALL) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (!value || value === defaultValue) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true }
    );
  }

  useEffect(() => {
    updateParam("q", debouncedSearch.trim(), "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // Filter options are built from the API data, e.g. every "behavior" that exists
  const filterOptions = useMemo(() => {
    if (!data) return {};
    const result = {};
    for (const filter of category.filters) {
      const counts = {};
      data.forEach((entry) => {
        const value = filter.getValue(entry);
        counts[value] = (counts[value] || 0) + 1;
      });
      result[filter.key] = Object.keys(counts)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((value) => ({ value, label: `${value} (${counts[value]})` }));
    }
    return result;
  }, [data, category]);

  const activeFilters = category.filters.map((filter) => ({ filter, value: searchParams.get(filter.key) || ALL }));
  const query = (searchParams.get("q") || "").toLowerCase();

  // Search + filter + sort the list
  const results = useMemo(() => {
    if (!data) return [];
    const sort = category.sorts.find((s) => s.key === sortKey) || category.sorts[0];
    return data
      .filter((entry) => entry.name?.toLowerCase().includes(query))
      .filter((entry) => activeFilters.every(({ filter, value }) => value === ALL || filter.getValue(entry) === value))
      .sort(sort.compare);
    // activeFilters is rebuilt from searchParams, so searchParams is the real dependency
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, query, sortKey, searchParams, category]);

  // Start again from the first page whenever the search or filters change
  useEffect(() => setVisibleCount(PAGE_SIZE), [searchParams]);

  const hasActiveFilters = query || activeFilters.some((f) => f.value !== ALL);

  function resetAll() {
    setSearchText("");
    setSearchParams({}, { replace: true });
  }

  return (
    <>
      <PageHeader icon={category.icon} title={category.title} text={category.intro} />

      {/* Search, filter and sort controls */}
      <section className="mc-panel mb-6 p-4" aria-label="Search and filters">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <SearchBar value={searchText} onChange={setSearchText} placeholder={`Search ${category.title.toLowerCase()}…`} />
          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {category.filters.map((filter) => (
              <SelectBox
                key={filter.key}
                id={`filter-${filter.key}`}
                label={filter.label}
                value={searchParams.get(filter.key) || ALL}
                options={[{ value: ALL, label: "All" }, ...(filterOptions[filter.key] || [])]}
                onChange={(value) => updateParam(filter.key, value)}
              />
            ))}
            <SelectBox
              id="sort"
              label="Sort by"
              value={sortKey}
              options={category.sorts.map((s) => ({ value: s.key, label: s.label }))}
              onChange={(value) => updateParam("sort", value, category.sorts[0].key)}
            />
          </div>
        </div>
        {data && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            <p>
              Showing <b>{Math.min(visibleCount, results.length)}</b> of <b>{results.length}</b>{" "}
              {results.length !== data.length && <>(from {data.length}) </>}
              {category.title.toLowerCase()}
            </p>
            {hasActiveFilters && (
              <button onClick={resetAll} className="font-bold underline hover:text-redstone">
                ✕ Clear search & filters
              </button>
            )}
          </div>
        )}
      </section>

      {loading && <Loader />}
      {error && <ErrorBox message={error} onRetry={reload} />}

      {data && results.length === 0 && (
        <EmptyState title="Nothing found">
          <p>No {category.title.toLowerCase()} match your search.</p>
          <button onClick={resetAll} className="mc-btn mt-4 px-4 py-2">Clear search</button>
        </EmptyState>
      )}

      {data && results.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {results.slice(0, visibleCount).map((entry, index) => (
              // some API entries share an id, so the index keeps keys unique
              <EntryCard key={`${entry.id}-${index}`} category={category} entry={entry} />
            ))}
          </div>

          {visibleCount < results.length && (
            <div className="mt-8 text-center">
              <button onClick={() => setVisibleCount((n) => n + PAGE_SIZE)} className="mc-btn mc-btn-green px-6 py-3 text-lg">
                ⛏️ Load more ({results.length - visibleCount} left)
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}
