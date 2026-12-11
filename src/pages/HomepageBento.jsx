import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../data/interactupData';

const DASH_DATA = {
  profile: {
    v1: '3',
    l1: 'Events Joined',
    v2: '5',
    l2: 'Achievements',
    v3: '1',
    l3: 'Certificate',
    note: 'Active Streak: 12 Days • Connect Circle',
  },
  events: {
    v1: '3',
    l1: 'Registered',
    v2: '2',
    l2: 'Upcoming',
    v3: '1',
    l3: 'Completed',
    note: 'Next: Public Speaking Challenge • Dec 15',
  },
  achievements: {
    v1: '5',
    l1: 'Badges Earned',
    v2: '250',
    l2: 'Impact Points',
    v3: 'Top 8%',
    l3: 'Cohort Rank',
    note: 'Latest Badge: Stage Confidence Milestone',
  },
  certificates: {
    v1: '1',
    l1: 'Verified Cert',
    v2: '2',
    l2: 'In Progress',
    v3: '100%',
    l3: 'Audit Score',
    note: 'Issued: Mystery Retail Audit Sprint',
  },
};

export default function HomepageBento() {
  const [activeTab, setActiveTab] = useState('profile');
  const currentDash = DASH_DATA[activeTab];

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
      {/* 2. HERO SECTION (Deep Forest Green Rounded Banner) */}
      <section
        aria-labelledby="hero-heading"
        className="bg-primary text-on-primary rounded-lg border border-primary hero-editorial-grid p-6 sm:p-10 lg:p-12 shadow-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Headline, Subtitle, Dual CTAs */}
          <div className="lg:col-span-4 flex flex-col items-start gap-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container shrink-0">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-md">6,000+ Members • 45+ Campuses</span>
            </span>

            <h1
              id="hero-heading"
              className="font-headline font-extrabold text-headline-lg sm:text-display-lg tracking-tight leading-tight text-on-primary"
            >
              Your Voice, Your Ideas, <span className="text-secondary">Your Future</span>
            </h1>

            <p className="font-body text-body-lg text-primary-container leading-relaxed">
              A vibrant platform for students to connect, participate and grow together!
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={ROUTE_PATHS.events}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-secondary text-on-secondary border border-secondary font-label text-label-lg shadow-sm hover:opacity-95 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-all duration-state-change"
              >
                <span>Explore Events →</span>
              </Link>
              <Link
                to={ROUTE_PATHS.applicationPortal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-transparent text-on-primary border border-on-primary/80 font-label text-label-lg hover:bg-on-primary hover:text-primary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary transition-all duration-state-change"
              >
                <span>Join Community</span>
              </Link>
            </div>
          </div>

          {/* Center Column: Realistic Editorial Student Group */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="w-full max-w-xs rounded-md overflow-hidden border border-secondary bg-primary-container shadow-sm">
              <img
                src="/images/hero-students.jpg"
                alt="Indian college students collaborating around a laptop and notebooks at The Innovation Hub"
                className="w-full h-72 lg:h-80 object-cover object-center block"
              />
            </div>
          </div>

          {/* Right Column: Floating White Card — Upcoming Events */}
          <div className="lg:col-span-5">
            <div className="bg-surface-card text-on-surface-card rounded-md border border-outline p-5 sm:p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 border-b border-outline pb-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                    calendar_month
                  </span>
                  <h2 className="font-headline font-bold text-title-lg text-on-surface">
                    Upcoming Events
                  </h2>
                </div>
                <Link
                  to={ROUTE_PATHS.events}
                  className="font-label text-label-md text-primary hover:underline shrink-0"
                >
                  View All →
                </Link>
              </div>

              {/* 3 Mini Event Cards Side-by-Side */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
                <Link
                  to={ROUTE_PATHS.speakingCoach}
                  className="group bg-surface border border-outline rounded-md p-3.5 flex flex-col justify-between gap-3 h-full hover:border-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change"
                >
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center self-start px-2 py-0.5 rounded bg-secondary text-on-secondary font-label text-label-sm shrink-0">
                      DEC 15
                    </span>
                    <h3 className="font-headline font-bold text-label-sm text-on-surface leading-snug">
                      Public Speaking Challenge
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant leading-snug">
                      Speak • Inspire • Win
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-primary group-hover:underline pt-1 border-t border-outline/60">
                    <span>Explore</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>

                <Link
                  to={ROUTE_PATHS.startupLaunchpad}
                  className="group bg-surface border border-outline rounded-md p-3.5 flex flex-col justify-between gap-3 h-full hover:border-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change"
                >
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center self-start px-2 py-0.5 rounded bg-secondary text-on-secondary font-label text-label-sm shrink-0">
                      DEC 20
                    </span>
                    <h3 className="font-headline font-bold text-label-sm text-on-surface leading-snug">
                      Idea Pitch Fest
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant leading-snug">
                      Turn Ideas into Impact
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-primary group-hover:underline pt-1 border-t border-outline/60">
                    <span>Pitch Now</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>

                <Link
                  to={ROUTE_PATHS.events}
                  className="group bg-surface border border-outline rounded-md p-3.5 flex flex-col justify-between gap-3 h-full hover:border-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change"
                >
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center self-start px-2 py-0.5 rounded bg-secondary text-on-secondary font-label text-label-sm shrink-0">
                      DEC 25
                    </span>
                    <h3 className="font-headline font-bold text-label-sm text-on-surface leading-snug">
                      Quiz Mania
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant leading-snug">
                      Test Your Knowledge
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-primary group-hover:underline pt-1 border-t border-outline/60">
                    <span>Join Quiz</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MIDDLE HORIZONTAL FEATURE STRIP (5-Column White Pill/Card Bar) */}
      <section
        aria-label="Core Platform Highlights"
        className="bg-surface-card border border-outline rounded-lg p-3 sm:p-4 shadow-sm"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          <Link
            to={ROUTE_PATHS.speakingCoach}
            className="flex items-center gap-3 p-3 rounded-md bg-surface border border-outline hover:border-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change"
          >
            <span className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                mic
              </span>
            </span>
            <span className="font-headline font-semibold text-label-lg text-on-surface leading-snug">
              Public Speaking Challenge
            </span>
          </Link>

          <Link
            to={ROUTE_PATHS.events}
            className="flex items-center gap-3 p-3 rounded-md bg-surface border border-outline hover:border-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change"
          >
            <span className="w-10 h-10 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                emoji_events
              </span>
            </span>
            <span className="font-headline font-semibold text-label-lg text-on-surface leading-snug">
              Exciting Competitions
            </span>
          </Link>

          <Link
            to={ROUTE_PATHS.opportunityMatcher}
            className="flex items-center gap-3 p-3 rounded-md bg-surface border border-outline hover:border-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change"
          >
            <span className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                groups
              </span>
            </span>
            <span className="font-headline font-semibold text-label-lg text-on-surface leading-snug">
              Student Community &amp; Networking
            </span>
          </Link>

          <Link
            to={ROUTE_PATHS.growthDashboard}
            className="flex items-center gap-3 p-3 rounded-md bg-surface border border-outline hover:border-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change"
          >
            <span className="w-10 h-10 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                workspace_premium
              </span>
            </span>
            <span className="font-headline font-semibold text-label-lg text-on-surface leading-snug">
              Certificates &amp; Achievements
            </span>
          </Link>

          <Link
            to={ROUTE_PATHS.applicationPortal}
            className="flex items-center gap-3 p-3 rounded-md bg-surface border border-outline hover:border-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change sm:col-span-2 md:col-span-1"
          >
            <span className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                trending_up
              </span>
            </span>
            <span className="font-headline font-semibold text-label-lg text-on-surface leading-snug">
              Grow Your Skills
            </span>
          </Link>
        </div>
      </section>

      {/* 4. BOTTOM 3-COLUMN BENTO GRID */}
      <section
        aria-label="Interactive Student Ecosystem Bento Grid"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Left Column (4 cols): Forest Green & Gold Accent Card — Public Speaking Challenge */}
        <article className="lg:col-span-4 bg-primary text-on-primary rounded-lg border border-primary p-6 shadow-sm flex flex-col justify-between gap-5 h-full hover:shadow-md transition-shadow duration-state-change">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md shrink-0">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  graphic_eq
                </span>
                <span>30-Sec AI Coach</span>
              </span>
              <span className="font-label text-label-md text-secondary-container">
                Let Your Voice Shine!
              </span>
            </div>

            <h2 className="font-headline font-bold text-headline-md text-on-primary">
              Public Speaking Challenge
            </h2>

            <p className="font-body text-body-md text-primary-container leading-relaxed">
              Share your thoughts, showcase your talent and get recognized!
            </p>
          </div>

          <div className="rounded-md overflow-hidden border border-secondary">
            <img
              src="/images/mic-booth.jpg"
              alt="Student speaker with a microphone on stage addressing an applauding audience"
              className="w-full h-44 object-cover object-top block"
            />
          </div>

          <Link
            to={ROUTE_PATHS.speakingCoach}
            className="inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded bg-secondary text-on-secondary border border-secondary font-label text-label-lg hover:opacity-95 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-all duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              mic
            </span>
            <span>Start Recording</span>
          </Link>
        </article>

        {/* Center Column (4 cols): Crisp White Card — Your Dashboard Preview */}
        <article className="lg:col-span-4 bg-surface-card text-on-surface-card rounded-lg border border-outline p-6 shadow-sm flex flex-col justify-between gap-5 h-full hover:shadow-md transition-shadow duration-state-change">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 border-b border-outline pb-3">
              <div className="flex items-center gap-2">
                <h2 className="font-headline font-bold text-title-md text-on-surface">
                  Your Dashboard Preview
                </h2>
                <span className="px-2 py-0.5 rounded bg-surface-muted border border-outline font-label text-label-sm text-on-surface-variant">
                  Demo
                </span>
              </div>
              <Link
                to={ROUTE_PATHS.growthDashboard}
                className="font-label text-label-md text-primary hover:underline shrink-0"
              >
                Member Login →
              </Link>
            </div>

            {/* Greeting & Gold Points Badge */}
            <div className="flex items-center justify-between gap-3 bg-surface-muted border border-outline rounded-md p-3.5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-headline font-bold text-label-lg border border-primary shrink-0"
                >
                  IU
                </span>
                <div>
                  <p className="font-headline font-bold text-label-lg text-on-surface">
                    Sample Member View
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">Demo preview</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md shrink-0">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  stars
                </span>
                <span>250 Points</span>
              </span>
            </div>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Dashboard preview sections"
              className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded bg-surface-muted border border-outline"
            >
              {[
                { key: 'profile', label: 'My Profile' },
                { key: 'events', label: 'Events' },
                { key: 'achievements', label: 'Achievements' },
                { key: 'certificates', label: 'Certificates' },
              ].map((tab) => {
                const selected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.key)}
                    className={
                      selected
                        ? 'dash-tab px-2 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm transition-colors duration-state-change'
                        : 'dash-tab px-2 py-1.5 rounded text-on-surface-variant hover:text-on-surface font-label text-label-sm transition-colors duration-state-change'
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* 3 Stat Boxes */}
            <div className="grid grid-cols-3 gap-2.5 items-stretch">
              <div className="bg-surface border border-outline rounded-md p-3 text-center flex flex-col items-center justify-center gap-1 min-h-[84px]">
                <span className="font-headline font-bold text-headline-md text-primary tabular-nums">
                  {currentDash.v1}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant leading-tight">
                  {currentDash.l1}
                </span>
              </div>
              <div className="bg-surface border border-outline rounded-md p-3 text-center flex flex-col items-center justify-center gap-1 min-h-[84px]">
                <span className="font-headline font-bold text-headline-md text-primary tabular-nums">
                  {currentDash.v2}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant leading-tight">
                  {currentDash.l2}
                </span>
              </div>
              <div className="bg-surface border border-outline rounded-md p-3 text-center flex flex-col items-center justify-center gap-1 min-h-[84px]">
                <span className="font-headline font-bold text-headline-md text-primary tabular-nums">
                  {currentDash.v3}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant leading-tight">
                  {currentDash.l3}
                </span>
              </div>
            </div>
          </div>

          {/* Preview Status Footer */}
          <Link
            to={ROUTE_PATHS.growthDashboard}
            className="bg-primary-container text-on-primary-container border border-outline rounded-md px-3.5 py-2.5 flex items-center justify-between gap-2 hover:border-primary transition-colors duration-state-change"
          >
            <span className="font-body text-body-sm">{currentDash.note}</span>
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </article>

        {/* Right Column (4 cols): Warm Cream & Gold Community Card */}
        <article className="md:col-span-2 lg:col-span-4 bg-surface-card text-on-surface-card rounded-lg border border-outline overflow-hidden shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow duration-state-change">
          <div className="relative">
            <img
              src="/images/community-celebration.jpg"
              alt="Students smiling and speaking together inside the InteractUp Upskill Hub"
              className="w-full h-52 object-cover object-top block"
            />
          </div>

          <div className="p-6 flex flex-col justify-between gap-5 flex-1 bg-surface-card border-t border-outline">
            <div className="flex flex-col gap-2.5">
              <span className="inline-flex items-center self-start gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md shrink-0">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  diversity_3
                </span>
                <span>13+ Active Communities</span>
              </span>
              <h2 className="font-headline font-bold text-headline-md text-primary leading-snug">
                Together We Learn, We Share, We Grow...
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                Join peer circles, live corporate audits, and campus leadership cohorts across 45+ universities.
              </p>
            </div>

            <Link
              to={ROUTE_PATHS.applicationPortal}
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded bg-primary text-on-primary border border-primary hover:opacity-95 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all duration-state-change"
            >
              <span className="font-label text-label-lg">Be a Part of InteractUp</span>
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
