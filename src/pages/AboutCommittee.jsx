import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMMITTEE_MEMBERS, EXTERNAL_LINKS, ROUTE_PATHS } from '../data/interactupData';

const PRIVILEGES = [
  {
    eyebrow: 'Onboarding Credential',
    title: 'Official Executive Offer Letter',
    desc: 'Authenticated appointment letter on formal InteractUp stationery certifying your tenure, role, and community credentials.',
  },
  {
    eyebrow: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    desc: 'Formal institutional accreditation awarded upon successful conclusion of your executive tenure with verifiable credential code.',
  },
  {
    eyebrow: "Founder's Office",
    title: 'Letter of Recommendation (LOR)',
    desc: 'Bespoke executive reference letter for university admissions, venture grants, and leadership roles based on tenure standing.',
  },
  {
    eyebrow: 'Lifetime Access',
    title: 'InteractUp Executive Alum Guild',
    desc: 'Lifetime access to our closed executive alumni directory, annual Community Fund endowment, and post-tenure initiatives.',
  },
];

export default function AboutCommittee({ onOpenJoinModal }) {
  const [tenureMode, setTenureMode] = useState('2026-2027');

  return (
    <main className="flex-1">
      {/* About & Mission Header */}
      <section className="border-b border-outline bg-surface-card py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-on-surface-variant">
              <Link to={ROUTE_PATHS.home} className="font-label text-label-md hover:text-primary">
                Home
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                chevron_right
              </span>
              <span className="font-label text-label-md text-primary">About &amp; Governance</span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Where Nervous Talkers Become National Leaders
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              InteractUp was founded to eradicate stage anxiety, dismantle transactional networking, and give students across tier-1 B-schools and regional colleges real-world corporate and leadership experience.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="p-5 rounded-md bg-surface border border-outline flex flex-col gap-1">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                6,000+
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Active Student Members
              </span>
            </div>
            <div className="p-5 rounded-md bg-surface border border-outline flex flex-col gap-1">
              <span className="font-headline text-headline-md text-primary tabular-nums">45+</span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Campus Chapters
              </span>
            </div>
            <div className="p-5 rounded-md bg-surface border border-outline flex flex-col gap-1">
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                120+
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                National Showcases
              </span>
            </div>
            <div className="p-5 rounded-md bg-surface border border-outline flex flex-col gap-1">
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                98%
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Anxiety Reduction
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* B2B & Campus Partnership Overview */}
      <section id="b2b-partnerships" className="bg-surface-muted border-b border-outline py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                B2B &amp; Institutional
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-1">
                Live Corporate Audits &amp; Campus Partnerships
              </h2>
            </div>
            <a
              href={EXTERNAL_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 self-start"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                handshake
              </span>
              <span>Partner With InteractUp</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <article className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
              <div className="flex flex-col gap-3">
                <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md self-start">
                  Corporate B2B Execution
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Live Corporate Audit Programs
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Deploy vetted, trained student and CA/MBA teams across 45+ cities for structured Mystery Audits, Stock &amp; Inventory Audits, and Fixed Asset Verification—with standardized reporting and turnaround SLAs.
                </p>
              </div>
              <div className="pt-4 border-t border-outline flex items-center justify-between">
                <span className="font-mono text-mono-md text-on-surface-variant">
                  Pan-India Field Network
                </span>
                <a
                  href={EXTERNAL_LINKS.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-lg text-primary hover:underline"
                >
                  Request B2B Brief →
                </a>
              </div>
            </article>

            <article className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
              <div className="flex flex-col gap-3">
                <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md self-start">
                  University &amp; College Chapters
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Campus Chapters &amp; Immersion
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Host an official InteractUp chapter on your campus for weekly impromptu debates, Connect Circle wellness mixers, or book a University Immersion Program (New Delhi Edition) cohort.
                </p>
              </div>
              <div className="pt-4 border-t border-outline flex items-center justify-between">
                <span className="font-mono text-mono-md text-on-surface-variant">
                  100% Free for Students
                </span>
                <a
                  href={EXTERNAL_LINKS.chapterForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-lg text-primary hover:underline"
                >
                  Start a Chapter →
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* National Core Committee Directory */}
      <section
        id="core-committee"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col gap-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              Leadership &amp; Governance
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              National Core Committee Directory
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Recognizing the dedicated student and alumni leaders steering InteractUp across operational tenures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center gap-1 p-1 rounded bg-surface-muted border border-outline"
              role="tablist"
              aria-label="Committee tenure filter"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tenureMode === '2026-2027'}
                onClick={() => setTenureMode('2026-2027')}
                className={
                  tenureMode === '2026-2027'
                    ? 'tenure-tab px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md'
                    : 'tenure-tab px-4 py-2 rounded text-on-surface-variant hover:text-on-surface font-label text-label-md'
                }
              >
                Tenure 2026–2027
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tenureMode === 'alumni'}
                onClick={() => setTenureMode('alumni')}
                className={
                  tenureMode === 'alumni'
                    ? 'tenure-tab px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md'
                    : 'tenure-tab px-4 py-2 rounded text-on-surface-variant hover:text-on-surface font-label text-label-md'
                }
              >
                Executive Privileges
              </button>
            </div>
            <button
              type="button"
              onClick={onOpenJoinModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-muted font-label text-label-md"
            >
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                admin_panel_settings
              </span>
              <span>Member / Admin Portal</span>
            </button>
          </div>
        </div>

        {/* Tenure 2026-2027 Roster */}
        {tenureMode === '2026-2027' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {COMMITTEE_MEMBERS.map((m) => (
              <article
                key={m.name}
                className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-4 h-full"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-full bg-primary-container text-primary inline-flex items-center justify-center font-headline text-title-lg font-bold">
                        {m.name[0]}
                      </span>
                      <div>
                        <h3 className="font-title text-title-md text-on-surface">{m.name}</h3>
                        <p className="font-label text-label-md text-primary">{m.role}</p>
                      </div>
                    </div>
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-mono text-mono-md tabular-nums">
                      {m.pts}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">{m.trait}</p>
                </div>
                <div className="pt-3 border-t border-outline flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Tenure 2026 - 2027
                  </span>
                  <span className="font-label text-label-md text-primary">Verified</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {PRIVILEGES.map((p) => (
              <article
                key={p.title}
                className="bg-surface-card border border-outline rounded-md p-6 flex flex-col gap-2"
              >
                <span className="font-label text-label-md text-primary">{p.eyebrow}</span>
                <h3 className="font-title text-title-lg text-on-surface">{p.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{p.desc}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
