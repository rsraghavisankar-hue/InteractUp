import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMMUNITIES_DATA, ROUTE_PATHS } from '../data/interactupData';

const GROUPS = [
  { key: 'all', label: 'All (13)' },
  { key: 'Core Circles', label: 'Core Circles' },
  { key: 'Speaking & Theatre', label: 'Speaking & Theatre' },
  { key: 'Professionals & Founders', label: 'Professionals & Founders' },
  { key: 'Projects & Chapters', label: 'Projects & Chapters' },
];

export default function ApplicationPortal() {
  const [activeGroup, setActiveGroup] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();
  const list = COMMUNITIES_DATA.filter((c) => {
    const matchGroup = activeGroup === 'all' || c.group === activeGroup;
    const matchQ =
      !q || c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
    return matchGroup && matchQ;
  });

  return (
    <main id="application-portal" className="flex-1">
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
                Centralized Application Portal
              </span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Application Portal &amp; 13+ Communities
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Access open registration forms for every InteractUp circle, coaching batch, live project track, and city chapter. All student community matches are 100% free.
            </p>
          </div>

          <span className="shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container border border-outline font-label text-label-md tabular-nums">
            {list.length} Active Communit{list.length === 1 ? 'y' : 'ies'}
          </span>
        </div>
      </section>

      {/* Filter Tabs & Search */}
      <section className="bg-surface-muted border-b border-outline py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Community groups"
          >
            {GROUPS.map((g) => {
              const active = activeGroup === g.key;
              return (
                <button
                  key={g.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(g.key)}
                  className={
                    active
                      ? 'portal-tab px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change'
                      : 'portal-tab px-4 py-2 rounded bg-surface-card text-on-surface border border-outline hover:border-primary font-label text-label-lg transition-colors duration-state-change'
                  }
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          <div className="w-full md:w-72 relative">
            <span
              className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="portal-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter communities..."
              aria-label="Filter communities"
              className="w-full pl-10 pr-4 py-2 rounded border border-outline-strong bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* Communities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {list.map((c) => (
            <article
              key={c.id}
              className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-5 h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {c.group}
                  </span>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                    {c.tag}
                  </span>
                </div>
                <h2 className="font-title text-title-md text-on-surface">{c.title}</h2>
                <p className="font-body text-body-md text-on-surface-variant">{c.desc}</p>
              </div>
              <footer className="pt-4 border-t border-outline flex items-center justify-between">
                <span className="font-label text-label-md text-primary">Open Portal</span>
                <a
                  href={c.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:opacity-95 font-label text-label-md transition-colors duration-state-change"
                >
                  <span>Apply / Open Form</span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
