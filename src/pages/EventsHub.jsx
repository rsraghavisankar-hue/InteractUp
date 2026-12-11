import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { EVENTS_DATA, EXTERNAL_LINKS, ROUTE_PATHS } from '../data/interactupData';

const CATEGORIES = [
  { key: 'all', label: 'All Events' },
  { key: 'Debates', label: 'Debates' },
  { key: 'Case Leagues', label: 'Case Leagues' },
  { key: 'Reels', label: 'Reels' },
  { key: 'Workshops', label: 'Workshops' },
];

export default function EventsHub() {
  const [category, setCategory] = useState('all');
  const [interest, setInterest] = useState('all');
  const [dateGroup, setDateGroup] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    if (!selectedEvent) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [selectedEvent]);

  const q = query.trim().toLowerCase();
  const filtered = EVENTS_DATA.filter((ev) => {
    const matchCat = category === 'all' || ev.category === category;
    const matchInt = interest === 'all' || ev.interest === interest;
    const matchDate = dateGroup === 'all' || ev.dateGroup === dateGroup;
    const matchQuery =
      !q ||
      ev.title.toLowerCase().includes(q) ||
      ev.desc.toLowerCase().includes(q) ||
      ev.format.toLowerCase().includes(q);
    return matchCat && matchInt && matchDate && matchQuery;
  });

  const resetAllFilters = () => {
    setCategory('all');
    setInterest('all');
    setDateGroup('all');
    setQuery('');
  };

  const openModal = (ev) => {
    setSelectedEvent(ev);
  };

  return (
    <main id="events-hub" className="flex-1">
      {/* Editorial Page Header */}
      <section className="border-b border-outline bg-surface-card py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-on-surface-variant">
              <Link to={ROUTE_PATHS.home} className="font-label text-label-md hover:text-primary">
                Home
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                chevron_right
              </span>
              <span className="font-label text-label-md text-primary">
                Smart Event Discovery &amp; Competitions
              </span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Active Competitions, Debates &amp; Workshops
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Browse live impromptu speaking battles, collaborative case leagues, city wellness mixers, and recorded showcase reels across the InteractUp ecosystem.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="shrink-0 inline-flex items-center px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container border border-outline font-label text-label-md tabular-nums">
              {filtered.length} Event{filtered.length === 1 ? '' : 's'} Listed
            </span>
          </div>
        </div>
      </section>

      {/* Search, Category Tabs & Filter Controls */}
      <section className="bg-surface-muted border-b border-outline py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Event categories">
            {CATEGORIES.map((cat) => {
              const active = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.key)}
                  className={
                    active
                      ? 'cat-tab px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change'
                      : 'cat-tab px-4 py-2 rounded bg-surface-card text-on-surface border border-outline hover:border-primary font-label text-label-lg transition-colors duration-state-change'
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search & Dropdown Filters */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 relative">
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="event-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search debates, case leagues, workshops, or chapters..."
                aria-label="Search events"
                className="w-full pl-10 pr-4 py-2.5 rounded border border-outline-strong bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
              />
            </div>

            <div className="md:col-span-3">
              <select
                id="filter-interest"
                aria-label="Filter by interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full py-2.5 px-3.5 rounded border border-outline-strong bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
              >
                <option value="all">Interest: All Areas</option>
                <option value="Speaking">Public Speaking &amp; Stage</option>
                <option value="Casing">Consulting &amp; Casing</option>
                <option value="Wellness">Wellness &amp; Networking</option>
                <option value="Startups">Startups &amp; Marketing</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                id="filter-date"
                aria-label="Filter by date"
                value={dateGroup}
                onChange={(e) => setDateGroup(e.target.value)}
                className="w-full py-2.5 px-3.5 rounded border border-outline-strong bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
              >
                <option value="all">Date: Any Timeframe</option>
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
                <option value="On-Demand">On-Demand / Archive</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Event Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filtered.map((ev) => {
              const badgeClass =
                ev.statusTone === 'primary'
                  ? 'bg-primary-container text-on-primary-container'
                  : ev.statusTone === 'gold'
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'bg-surface-muted text-on-surface-variant';

              return (
                <article
                  key={ev.id}
                  className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-5 h-full"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-full ${badgeClass} border border-outline font-label text-label-md`}
                      >
                        {ev.status}
                      </span>
                      <span className="font-mono text-mono-md text-on-surface-variant">
                        {ev.dateLabel}
                      </span>
                    </div>
                    <h2 className="font-title text-title-md text-on-surface">{ev.title}</h2>
                    <p className="font-body text-body-md text-on-surface-variant">{ev.desc}</p>
                  </div>
                  <footer className="pt-4 border-t border-outline flex items-center justify-between gap-3">
                    <span className="font-label text-label-md text-on-surface-variant">
                      {ev.format}
                    </span>
                    {ev.applyUrl ? (
                      <a
                        href={ev.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:opacity-95 font-label text-label-lg transition-colors duration-state-change"
                      >
                        <span>{ev.actionLabel}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openModal(ev)}
                        className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:opacity-95 font-label text-label-lg transition-colors duration-state-change"
                      >
                        <span>{ev.actionLabel}</span>
                      </button>
                    )}
                  </footer>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-surface-card border border-outline rounded-md p-10 text-center max-w-lg mx-auto flex flex-col items-center gap-4">
            <span
              className="material-symbols-outlined text-headline-lg text-on-surface-variant"
              aria-hidden="true"
            >
              event_busy
            </span>
            <h2 className="font-title text-title-lg text-on-surface">No matching events found</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Try clearing your search term or switching the category and date filters.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>

      {/* Showcase / Archive Details Modal (for gallery items without external registration links) */}
      {selectedEvent && (
        <div
          id="register-modal"
          className="fixed inset-0 z-50 bg-on-surface/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reg-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedEvent(null);
          }}
        >
          <div
            className="w-full h-full flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedEvent(null);
            }}
          >
            <div className="bg-surface-card border border-outline rounded-lg max-w-md w-full p-6 shadow-lg flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-label text-label-md text-primary uppercase tracking-wider">
                    {selectedEvent.category} • {selectedEvent.dateLabel}
                  </span>
                  <h3 id="reg-modal-title" className="font-headline text-headline-md text-on-surface">
                    {selectedEvent.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close details modal"
                  onClick={() => setSelectedEvent(null)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline hover:bg-surface-muted text-on-surface"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <p className="font-body text-body-md text-on-surface-variant">
                {selectedEvent.desc}
              </p>

              <div className="p-3.5 rounded bg-surface-muted border border-outline font-body text-body-sm text-on-surface">
                {selectedEvent.format} — Direct online registration form is not listed for this showcase item. Join the official InteractUp WhatsApp community for schedule updates and session links.
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={EXTERNAL_LINKS.whatsappGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                >
                  <span>Join Official WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="px-4 py-2.5 rounded bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-muted font-label text-label-md"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
