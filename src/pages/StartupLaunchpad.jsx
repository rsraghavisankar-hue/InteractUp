import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COFOUNDERS_DATA, EXTERNAL_LINKS, ROUTE_PATHS } from '../data/interactupData';

const ROLE_TABS = [
  { key: 'all', label: 'All Builders' },
  { key: 'Tech', label: 'Tech / Product' },
  { key: 'Finance', label: 'CA / Finance' },
  { key: 'Growth', label: 'MBA / Growth' },
];

const INITIAL_CHECKLIST = [
  {
    id: 'interviews',
    title: '1. Problem & User Interviews',
    desc: 'Spoken to at least 5 real target users before writing code.',
    checked: true,
  },
  {
    id: 'mockup',
    title: '2. Simple Functional Mockup',
    desc: 'Built a focused single-flow prototype ready for peer testing.',
    checked: true,
  },
  {
    id: 'economics',
    title: '3. Unit Economics & Pricing Sketch',
    desc: 'Outlined customer acquisition channel and basic cost model.',
    checked: false,
  },
  {
    id: 'pitch',
    title: '4. 3-Minute Weekend Pitch',
    desc: 'Prepared a crisp 3-minute walkthrough for the Sunday showcase.',
    checked: false,
  },
];

export default function StartupLaunchpad() {
  const [pitchName, setPitchName] = useState('');
  const [pitchStage, setPitchStage] = useState('idea');
  const [pitchSummary, setPitchSummary] = useState('');
  const [pitchSeeking, setPitchSeeking] = useState('Tech & Product');
  const [pitchUrl, setPitchUrl] = useState('');

  const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);
  const [activeRole, setActiveRole] = useState('all');

  const filteredCofounders = COFOUNDERS_DATA.filter(
    (c) => activeRole === 'all' || c.role === activeRole
  );

  const toggleChecklist = (id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  return (
    <main id="launchpad" className="flex-1">
      {/* Editorial Page Header */}
      <section className="border-b border-outline bg-surface-card py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-on-surface-variant">
              <Link to={ROUTE_PATHS.home} className="font-label text-label-md hover:text-primary">
                Home
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                chevron_right
              </span>
              <span className="font-label text-label-md text-primary">Builders Launchpad</span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Startup Launchpad &amp; Co-Founder Matching
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Turn theory into real execution. Submit your pitch outline for weekend peer check-ins, track your MVP readiness checklist, and match with complementary CA, MBA, and tech co-founders.
            </p>
          </div>

          <span className="shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container border border-outline font-label text-label-md">
            Blueprint Syndicate • Zero-Ego Peer Ownership
          </span>
        </div>
      </section>

      {/* Pitch Deck Portal & MVP Checklist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Pitch Deck Submission Portal */}
          <article className="lg:col-span-7 bg-surface-card border border-outline rounded-md p-6 lg:p-8 shadow-sm flex flex-col gap-6">
            <div>
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Weekend Venture Showcase
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                Submit Your Pitch Deck
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mt-1">
                Draft your outline below as a quick prep scratchpad, then click &ldquo;Submit Pitch Deck&rdquo; to submit via the official Blueprint Syndicate Google Form.
              </p>
            </div>

            <form
              id="pitch-form"
              className="flex flex-col gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pitch-name" className="font-label text-label-md text-on-surface">
                    Venture / Project Name
                  </label>
                  <input
                    id="pitch-name"
                    type="text"
                    placeholder="e.g. CampusAudit Pro"
                    required
                    value={pitchName}
                    onChange={(e) => setPitchName(e.target.value)}
                    className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pitch-stage" className="font-label text-label-md text-on-surface">
                    Current Stage
                  </label>
                  <select
                    id="pitch-stage"
                    value={pitchStage}
                    onChange={(e) => setPitchStage(e.target.value)}
                    className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                  >
                    <option value="idea">Idea &amp; Problem Validation</option>
                    <option value="mockup">Clickable Mockup / Prototype</option>
                    <option value="mvp">Live MVP with Early Users</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="pitch-summary" className="font-label text-label-md text-on-surface">
                  One-Line Problem &amp; Solution
                </label>
                <input
                  id="pitch-summary"
                  type="text"
                  placeholder="Who does it help and what bottleneck does it remove?"
                  required
                  value={pitchSummary}
                  onChange={(e) => setPitchSummary(e.target.value)}
                  className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pitch-seeking" className="font-label text-label-md text-on-surface">
                    Co-Founder Skills Sought
                  </label>
                  <select
                    id="pitch-seeking"
                    value={pitchSeeking}
                    onChange={(e) => setPitchSeeking(e.target.value)}
                    className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                  >
                    <option value="Tech & Product">Tech / Full-Stack Builder</option>
                    <option value="Finance & CA">CA / Finance &amp; Valuation</option>
                    <option value="Growth & MBA">MBA / Growth &amp; Operations</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pitch-url" className="font-label text-label-md text-on-surface">
                    Pitch Deck or Notion Link
                  </label>
                  <input
                    id="pitch-url"
                    type="url"
                    placeholder="https://..."
                    required
                    value={pitchUrl}
                    onChange={(e) => setPitchUrl(e.target.value)}
                    className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <a
                  href={EXTERNAL_LINKS.pitchDeckForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    upload_file
                  </span>
                  <span>Submit Pitch Deck</span>
                </a>
              </div>
            </form>
          </article>

          {/* Right 5 Columns: MVP Checklist Guidelines */}
          <article className="lg:col-span-5 bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col gap-5">
            <div>
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Startup Check-in Guidelines
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                MVP Readiness Checklist
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mt-1">
                Weekly peer check-ins focus on resolving launch roadblocks—zero card-swapping, just peer ownership.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  className="p-3.5 rounded bg-surface border border-outline flex items-start gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleChecklist(item.id)}
                    className="mt-0.5 rounded border-outline-strong text-primary focus:ring-primary"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-label-lg text-on-surface">{item.title}</span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {item.desc}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Co-Founder Matchmaking Directory */}
      <section className="bg-surface-muted border-t border-outline py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Co-Founder Matchmaking
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Active Builders Seeking Co-Founders
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter co-founders by skill"
            >
              {ROLE_TABS.map((tab) => {
                const active = activeRole === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveRole(tab.key)}
                    className={
                      active
                        ? 'cofounder-tab px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md'
                        : 'cofounder-tab px-4 py-2 rounded bg-surface-card text-on-surface border border-outline hover:border-primary font-label text-label-md'
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {filteredCofounders.map((c) => (
              <article
                key={c.name}
                className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-5 h-full"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="w-11 h-11 rounded-full bg-primary-container text-primary inline-flex items-center justify-center font-headline text-title-md font-bold border border-outline shrink-0"
                      >
                        {c.initials}
                      </span>
                      <div>
                        <h3 className="font-title text-title-md text-on-surface">{c.name}</h3>
                        <p className="font-body text-body-sm text-on-surface-variant">{c.city}</p>
                      </div>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                      {c.badge}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 text-body-sm">
                    <p className="font-body text-on-surface">
                      <span className="font-semibold">Brings:</span> {c.offers}
                    </p>
                    <p className="font-body text-on-surface-variant">
                      <span className="font-semibold text-on-surface">Seeking:</span> {c.seeks}
                    </p>
                  </div>
                </div>
                <footer className="pt-4 border-t border-outline flex items-center justify-between">
                  <span className="font-label text-label-md text-primary">
                    Blueprint Syndicate
                  </span>
                  <a
                    href={`${EXTERNAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                      `Hey ${c.name}! I saw your builder profile on InteractUp Startup Launchpad (${c.badge}) and would love to connect.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:opacity-95"
                  >
                    Request Intro
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
