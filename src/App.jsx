import { useState, useCallback, useEffect, useRef } from "react";
import Character from "./components/Character";
import { useCharacters } from "./hooks/useCharacters";
import "./App.css";

const STATUS_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "alive", label: "Alive" },
  { value: "dead", label: "Dead" },
];

export default function App() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const gridRef = useRef(null);

  const handleNameChange = useCallback((e) => {
    setInputValue(e.target.value.toLowerCase());
  }, []);
  // Reset page when status changes
  const handleStatusChange = useCallback((e) => {
    setStatus(e.target.value);
    setPage(1);
  }, []);

  const { characters, info, loading, error } = useCharacters({
    page,
    status,
    name: name,
  });
  const [inputValue, setInputValue] = useState(name);
  // Scroll to top of grid smoothly on page change
  useEffect(() => {
    const timer = setTimeout(() => {
      setName(inputValue);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [inputValue]);

  const totalPages = info?.pages ?? 1;
  const currentCount = info?.count ?? 0;

  // Pagination: show at most 7 page buttons
  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = new Set([1, totalPages, page]);
    if (page > 1) pages.add(page - 1);
    if (page < totalPages) pages.add(page + 1);
    if (page > 3) pages.add(page - 2);
    if (page < totalPages - 2) pages.add(page + 2);
    return [...pages].sort((a, b) => a - b);
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="app">
      {/* Background decorations */}
      <div className="bg-portal bg-portal-1" aria-hidden="true" />
      <div className="bg-portal bg-portal-2" aria-hidden="true" />
      <div className="scanline" aria-hidden="true" />

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo-area">
            <div className="portal-icon" aria-hidden="true">
              <div className="portal-ring portal-ring-1" />
              <div className="portal-ring portal-ring-2" />
              <div className="portal-core" />
            </div>
            <div className="header-titles">
              <h1 className="app-title">RICK & MORTY</h1>
              <p className="app-subtitle">
                Interdimensional Character Database
              </p>
            </div>
          </div>

          {currentCount > 0 && !loading && (
            <div className="total-count">
              <span className="count-number">
                {currentCount.toLocaleString()}
              </span>
              <span className="count-label">entities found</span>
            </div>
          )}
        </div>
      </header>

      {/* Controls */}
      <section className="controls" aria-label="Filter controls">
        <div className="controls-inner">
          {/* Name filter */}
          <div className="control-group">
            <label htmlFor="name-filter" className="control-label">
              Search by Name
            </label>
            <div className="input-wrapper">
              <svg
                className="input-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                id="name-filter"
                type="text"
                className="filter-input"
                placeholder="e.g. Rick, Morty, Beth..."
                value={inputValue}
                onChange={handleNameChange}
                autoComplete="off"
              />
              {name && (
                <button
                  className="clear-btn"
                  onClick={() => {
                    setName("");
                    setPage(1);
                  }}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Status filter */}
          <div className="control-group">
            <label htmlFor="status-filter" className="control-label">
              Filter by Status
            </label>
            <div className="select-wrapper">
              <select
                id="status-filter"
                className="filter-select"
                value={status}
                onChange={handleStatusChange}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <svg
                className="select-arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          {/* Active filter pills */}
          {(status || name) && (
            <div className="filter-pills">
              {status && (
                <span className="pill pill--status">
                  Status: {status}
                  <button
                    className="pill-remove"
                    onClick={() => {
                      setStatus("");
                      setPage(1);
                    }}
                    aria-label="Remove status filter"
                  >
                    ✕
                  </button>
                </span>
              )}
              {name && (
                <span className="pill pill--name">
                  Name: &quot;{name}&quot;
                  <button
                    className="pill-remove"
                    onClick={() => {
                      setName("");
                      setPage(1);
                    }}
                    aria-label="Remove name filter"
                  >
                    ✕
                  </button>
                </span>
              )}
              <button
                className="clear-all-btn"
                onClick={() => {
                  setName("");
                  setStatus("");
                  setPage(1);
                }}
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Main content */}
      <main className="main-content" ref={gridRef}>
        {/* Loading state */}
        {loading && (
          <div className="state-container">
            <div className="loader">
              <div className="loader-portal">
                <div className="loader-ring r1" />
                <div className="loader-ring r2" />
                <div className="loader-ring r3" />
                <div className="loader-core" />
              </div>
              <p className="loader-text">Traversing dimensions...</p>
            </div>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="state-container">
            <div className="error-card">
              <span className="error-icon">⚡</span>
              <h3 className="error-title">Wormhole Unstable</h3>
              <p className="error-message">{error}</p>
              <button
                className="retry-btn"
                onClick={() => window.location.reload()}
              >
                Re-initialize Portal
              </button>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && characters.length === 0 && (
          <div className="state-container">
            <div className="empty-card">
              <div className="empty-icon">🔭</div>
              <h3 className="empty-title">No Entities Detected</h3>
              <p className="empty-message">
                No characters match your current filters across all known
                dimensions.
              </p>
              <button
                className="retry-btn"
                onClick={() => {
                  setName("");
                  setStatus("");
                  setPage(1);
                }}
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}

        {/* Character grid */}
        {!loading && !error && characters.length > 0 && (
          <>
            <div className="character-grid" role="list" aria-label="Characters">
              {characters.map((character) => (
                <div key={character.id} role="listitem" className="grid-item">
                  <Character character={character} />
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="pagination" aria-label="Pagination">
                <button
                  className="page-btn page-btn--nav"
                  onClick={() => setPage(1)}
                  disabled={page === 1}
                  aria-label="First page"
                >
                  «
                </button>
                <button
                  className="page-btn page-btn--nav"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  aria-label="Previous page"
                >
                  ‹
                </button>

                {pageNumbers.map((p, idx) => {
                  const prevP = pageNumbers[idx - 1];
                  const showEllipsis = prevP && p - prevP > 1;
                  return (
                    <span key={p} className="page-group">
                      {showEllipsis && (
                        <span className="page-ellipsis">···</span>
                      )}
                      <button
                        className={`page-btn ${page === p ? "page-btn--active" : ""}`}
                        onClick={() => setPage(p)}
                        aria-label={`Page ${p}`}
                        aria-current={page === p ? "page" : undefined}
                      >
                        {p}
                      </button>
                    </span>
                  );
                })}

                <button
                  className="page-btn page-btn--nav"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  aria-label="Next page"
                >
                  ›
                </button>
                <button
                  className="page-btn page-btn--nav"
                  onClick={() => setPage(totalPages)}
                  disabled={page === totalPages}
                  aria-label="Last page"
                >
                  »
                </button>
              </nav>
            )}

            {/* Page info */}
            <p className="page-info">
              Page <strong>{page}</strong> of <strong>{totalPages}</strong> ·{" "}
              <strong>{currentCount.toLocaleString()}</strong> total characters
            </p>
          </>
        )}
      </main>
    </div>
  );
}
