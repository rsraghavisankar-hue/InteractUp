import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROUTE_PATHS, SEARCH_INDEX } from '../data/interactupData';

export default function Navbar({ onOpenJoinModal }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [initiativesOpen, setInitiativesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  const isHome = location.pathname === '/';
  const isEvents = location.pathname === ROUTE_PATHS.events;
  const isInitiatives = [
    ROUTE_PATHS.speakingCoach,
    ROUTE_PATHS.startupLaunchpad,
    ROUTE_PATHS.opportunityMatcher,
  ].includes(location.pathname);
  const isLiveProjects = location.pathname === ROUTE_PATHS.about && location.hash === '#b2b-partnerships';
  const isDashboard = location.pathname === ROUTE_PATHS.growthDashboard;
  const isAbout = location.pathname === ROUTE_PATHS.about && location.hash !== '#b2b-partnerships';

  useEffect(() => {
    setInitiativesOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setInitiativesOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setInitiativesOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const navLinkClass = (active) =>
    active
      ? 'inline-flex items-center gap-1.5 px-2.5 py-2 rounded bg-primary-container text-on-primary-container font-label text-label-md transition-colors duration-state-change'
      : 'inline-flex items-center gap-1.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-muted font-label text-label-md transition-colors duration-state-change';

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchMatches = trimmedQuery
    ? SEARCH_INDEX.filter(
        (item) =>
          item.label.toLowerCase().includes(trimmedQuery) ||
          item.keywords.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchMatches.length > 0) {
      navigate(searchMatches[0].path);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="bg-surface-card border-b border-outline sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Logo + Tagline */}
        <Link
          to={ROUTE_PATHS.home}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <span className="w-9 h-9 rounded bg-primary text-on-primary inline-flex items-center justify-center font-headline font-bold text-title-md border border-primary">
            IU
          </span>
          <span className="flex flex-col">
            <span className="font-headline font-bold text-title-md text-on-surface leading-tight">
              InteractUp
            </span>
            <span className="font-label text-label-sm text-on-surface-variant tracking-normal">
              Connect • Share • Grow
            </span>
          </span>
        </Link>

        {/* Center: 6 Unified Navigation Links with Icons */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          <Link to={ROUTE_PATHS.home} className={navLinkClass(isHome)}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              home
            </span>
            <span>Home</span>
          </Link>

          <Link to={ROUTE_PATHS.events} className={navLinkClass(isEvents)}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              event
            </span>
            <span>Events</span>
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              id="unified-initiatives-btn"
              type="button"
              aria-expanded={initiativesOpen}
              aria-controls="unified-initiatives-menu"
              onClick={(e) => {
                e.stopPropagation();
                setInitiativesOpen((prev) => !prev);
              }}
              className={`${navLinkClass(isInitiatives)} gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                auto_awesome
              </span>
              <span>Initiatives</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                expand_more
              </span>
            </button>

            {initiativesOpen && (
              <div
                id="unified-initiatives-menu"
                className="absolute left-0 mt-2 w-72 bg-surface-card border border-outline rounded-md shadow-lg p-2 z-50"
              >
                <div className="px-3 py-1.5 border-b border-outline mb-1">
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                    Explore Categories
                  </span>
                </div>
                <Link
                  to={ROUTE_PATHS.speakingCoach}
                  className="flex flex-col gap-0.5 px-3 py-2 rounded hover:bg-surface-muted transition-colors duration-state-change"
                >
                  <span className="font-label text-label-md text-on-surface">
                    30s AI Speaking Coach
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Spontaneous booth &amp; scorecard
                  </span>
                </Link>
                <Link
                  to={ROUTE_PATHS.startupLaunchpad}
                  className="flex flex-col gap-0.5 px-3 py-2 rounded hover:bg-surface-muted transition-colors duration-state-change"
                >
                  <span className="font-label text-label-md text-on-surface">
                    Startup Launchpad
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Pitch deck &amp; co-founder matching
                  </span>
                </Link>
                <Link
                  to={ROUTE_PATHS.opportunityMatcher}
                  className="flex flex-col gap-0.5 px-3 py-2 rounded hover:bg-surface-muted transition-colors duration-state-change"
                >
                  <span className="font-label text-label-md text-on-surface">
                    AI Opportunity Matcher
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Personalized circle &amp; project finder
                  </span>
                </Link>
                <Link
                  to={ROUTE_PATHS.applicationPortal}
                  className="flex flex-col gap-0.5 px-3 py-2 rounded hover:bg-surface-muted transition-colors duration-state-change"
                >
                  <span className="font-label text-label-md text-on-surface">
                    13+ Communities
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Connect Circle, Mind Nutrients &amp; more
                  </span>
                </Link>
              </div>
            )}
          </div>

          <Link to={ROUTE_PATHS.liveProjects} className={navLinkClass(isLiveProjects)}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              work
            </span>
            <span>Live Projects</span>
          </Link>

          <Link to={ROUTE_PATHS.growthDashboard} className={navLinkClass(isDashboard)}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              dashboard
            </span>
            <span>Dashboard</span>
          </Link>

          <Link to={ROUTE_PATHS.about} className={navLinkClass(isAbout)}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              info
            </span>
            <span>About</span>
          </Link>
        </nav>

        {/* Right: Search + Team Login + Application Portal */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="unified-search-btn"
            type="button"
            aria-label="Search InteractUp"
            aria-expanded={searchOpen}
            aria-controls="unified-search-bar"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-card text-on-surface border border-outline hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              search
            </span>
          </button>

          <button
            id="open-login-btn"
            type="button"
            onClick={onOpenJoinModal}
            className="hidden md:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary font-label text-label-md transition-colors duration-state-change shrink-0"
          >
            <span
              className="material-symbols-outlined text-title-md text-on-surface-variant"
              aria-hidden="true"
            >
              lock_open
            </span>
            <span>Team Login</span>
          </button>

          <Link
            to={ROUTE_PATHS.applicationPortal}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded bg-primary text-on-primary border border-primary hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary font-label text-label-md transition-colors duration-state-change shrink-0"
          >
            <span>Application Portal</span>
          </Link>

          <button
            id="unified-mobile-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="unified-mobile-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-surface-card text-on-surface border border-outline hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div id="unified-search-bar" className="border-t border-outline bg-surface-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col gap-2">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-on-surface-variant text-title-md"
                aria-hidden="true"
              >
                search
              </span>
              <input
                ref={searchInputRef}
                id="unified-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events, AI Speaking Coach, Live Audits, or 13+ Communities..."
                className="w-full bg-surface-card border border-outline rounded px-3 py-2 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
              />
              <button
                id="unified-search-close"
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="px-3 py-2 rounded font-label text-label-md text-on-surface-variant hover:text-on-surface"
              >
                Close
              </button>
            </form>

            {trimmedQuery && (
              <div className="bg-surface-card border border-outline rounded-md p-2 flex flex-col gap-1">
                {searchMatches.length > 0 ? (
                  searchMatches.map((item) => (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => {
                        navigate(item.path);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between px-3 py-2 rounded text-left hover:bg-surface-muted transition-colors"
                    >
                      <span className="font-label text-label-md text-on-surface">
                        {item.label}
                      </span>
                      <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-2 font-body text-body-sm text-on-surface-variant">
                    No matching screens found. Try &ldquo;events&rdquo;, &ldquo;speaking&rdquo;, &ldquo;audits&rdquo;, or &ldquo;communities&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="unified-mobile-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-outline bg-surface-card px-4 py-3 space-y-1"
        >
          <Link
            to={ROUTE_PATHS.home}
            className="flex items-center gap-2 px-3 py-2 rounded text-on-surface hover:bg-surface-muted font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              home
            </span>
            <span>Home</span>
          </Link>
          <Link
            to={ROUTE_PATHS.events}
            className="flex items-center gap-2 px-3 py-2 rounded text-on-surface hover:bg-surface-muted font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              event
            </span>
            <span>Events</span>
          </Link>
          <Link
            to={ROUTE_PATHS.speakingCoach}
            className="flex items-center gap-2 px-3 py-2 rounded text-on-surface hover:bg-surface-muted font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              mic
            </span>
            <span>30s AI Speaking Coach</span>
          </Link>
          <Link
            to={ROUTE_PATHS.startupLaunchpad}
            className="flex items-center gap-2 px-3 py-2 rounded text-on-surface hover:bg-surface-muted font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              rocket_launch
            </span>
            <span>Startup Launchpad</span>
          </Link>
          <Link
            to={ROUTE_PATHS.opportunityMatcher}
            className="flex items-center gap-2 px-3 py-2 rounded text-on-surface hover:bg-surface-muted font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              auto_awesome
            </span>
            <span>AI Opportunity Matcher</span>
          </Link>
          <Link
            to={ROUTE_PATHS.liveProjects}
            className="flex items-center gap-2 px-3 py-2 rounded text-on-surface hover:bg-surface-muted font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              work
            </span>
            <span>Live Projects</span>
          </Link>
          <Link
            to={ROUTE_PATHS.growthDashboard}
            className="flex items-center gap-2 px-3 py-2 rounded text-on-surface hover:bg-surface-muted font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              dashboard
            </span>
            <span>Dashboard</span>
          </Link>
          <Link
            to={ROUTE_PATHS.about}
            className="flex items-center gap-2 px-3 py-2 rounded text-on-surface hover:bg-surface-muted font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              info
            </span>
            <span>About</span>
          </Link>
          <div className="pt-2 border-t border-outline flex flex-col gap-2">
            <Link
              to={ROUTE_PATHS.applicationPortal}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-md"
            >
              Application Portal
            </Link>
            <button
              type="button"
              id="mobile-login-btn"
              onClick={() => {
                setMobileOpen(false);
                onOpenJoinModal();
              }}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded bg-surface-card text-on-surface border border-outline-strong font-label text-label-md"
            >
              Team Login
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
