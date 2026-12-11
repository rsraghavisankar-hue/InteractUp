import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS, ROUTE_PATHS } from '../data/interactupData';

const STREAMS = [
  {
    key: 'undergrad',
    title: 'College / University Undergraduate',
    desc: 'B.Com, BBA, B.Tech, BA, or B.Sc students building confidence & live project experience',
  },
  {
    key: 'mba_ca',
    title: 'MBA Scholar, CA, or Finance Student',
    desc: 'Focused on consulting casing, stock/fixed-asset audits, and placement interviews',
  },
  {
    key: 'founder',
    title: 'Early-Stage Founder or Builder',
    desc: 'Validating an MVP, seeking co-founders, or pitching in weekend showcases',
  },
  {
    key: 'professional',
    title: 'Working Professional or Creative',
    desc: 'Non-MBA corporate chapters, theatre storytelling, or executive communication',
  },
];

const INTERESTS = [
  {
    key: 'speaking',
    icon: 'mic',
    title: 'Impromptu Speaking & Fluency',
    desc: 'Conquer stage fear & debates',
  },
  {
    key: 'audits',
    icon: 'fact_check',
    title: 'Live Corporate Audits',
    desc: 'Mystery, Stock & Fixed Asset field work',
  },
  {
    key: 'wellness',
    icon: 'favorite',
    title: 'Wellness & Peer Circles',
    desc: 'Authentic zero-ego friendships',
  },
  {
    key: 'casing',
    icon: 'analytics',
    title: 'Casing & Valuation',
    desc: 'Mind Nutrients & consulting prep',
  },
  {
    key: 'startup',
    icon: 'rocket_launch',
    title: 'Startup & Co-Founders',
    desc: 'MVP testing & Blueprint Syndicate',
  },
  {
    key: 'branding',
    icon: 'badge',
    title: 'LinkedIn & Personal Brand',
    desc: 'Verified portfolio & streak badges',
  },
];

const SKILLS = [
  { key: 'communication', label: 'Public Speaking' },
  { key: 'research', label: 'Field Research' },
  { key: 'excel', label: 'Excel & Finance' },
  { key: 'operations', label: 'Event Operations' },
  { key: 'storytelling', label: 'Content & Reels' },
  { key: 'product', label: 'Product / Tech' },
];

const PACES = [
  { key: 'consistent', title: 'Consistent', desc: 'Weekly live sessions' },
  { key: 'flexible', title: 'Flexible', desc: 'Bi-weekly workshops' },
  { key: 'casual', title: 'Weekend Only', desc: 'Debates & mixers' },
];

const CATALOG = [
  {
    id: 'fluency',
    category: 'Fluency Batch',
    title: "Mrs. Shweta Shukla's 4-Person Fluency Batch",
    desc: 'Intensive small-group impromptu speaking & stage anxiety elimination (Mon/Wed slots).',
    cta: 'Book Slot Allocation',
    externalUrl: EXTERNAL_LINKS.fluencyForm,
    streams: ['undergrad', 'mba_ca', 'professional'],
    interests: ['speaking', 'branding'],
    skills: ['communication'],
  },
  {
    id: 'mystery-audit',
    category: 'Live Corporate Project',
    title: 'Mystery & Retail Experience Audit',
    desc: 'Field evaluation of partner retail touchpoints and service compliance with verified certificate.',
    cta: 'Apply for Live Project',
    to: ROUTE_PATHS.liveProjects,
    streams: ['undergrad', 'mba_ca'],
    interests: ['audits', 'casing'],
    skills: ['research', 'operations'],
  },
  {
    id: 'stock-audit',
    category: 'Live Corporate Project',
    title: 'Stock & Fixed Asset Audit Track',
    desc: 'Physical inventory verification and asset register reconciliation alongside CA/MBA leads.',
    cta: 'Join Audit Cohort',
    to: ROUTE_PATHS.liveProjects,
    streams: ['mba_ca', 'undergrad'],
    interests: ['audits', 'casing'],
    skills: ['excel', 'research'],
  },
  {
    id: 'mind-nutrients',
    category: 'Workshop & Casing',
    title: 'Mind Nutrients Peer Casing Hub',
    desc: 'Invite-only 6–7 peer sprints teaching modern consulting frameworks and valuation models.',
    cta: 'Request Invite',
    externalUrl: EXTERNAL_LINKS.mindNutrientsForm,
    streams: ['mba_ca', 'founder', 'professional'],
    interests: ['casing', 'audits'],
    skills: ['excel', 'communication'],
  },
  {
    id: 'connect-circle',
    category: 'Community Circle',
    title: 'Connect Circle Wellness Mixer',
    desc: 'Curated 10–12 peer emotional wellness circle with bonding games and zero-ego support.',
    cta: 'Join Connect Circle',
    externalUrl: EXTERNAL_LINKS.chapterForm,
    streams: ['undergrad', 'mba_ca', 'professional', 'founder'],
    interests: ['wellness', 'speaking'],
    skills: ['storytelling', 'communication'],
  },
  {
    id: 'blueprint',
    category: 'Community & Launchpad',
    title: 'Blueprint Syndicate & Co-Founder Hub',
    desc: 'Weekly MVP check-ins, pitch deck feedback, and CA/MBA/Tech co-founder matchmaking.',
    cta: 'Submit Startup Idea',
    externalUrl: EXTERNAL_LINKS.pitchDeckForm,
    streams: ['founder', 'mba_ca', 'professional'],
    interests: ['startup', 'branding'],
    skills: ['product', 'operations'],
  },
];

const ACTIVE_PEERS = [
  {
    name: 'Arjun S.',
    initials: 'AS',
    role: 'MBA Consulting • Delhi NCR',
    match: '94% Peer',
    bio: 'Preparing for consulting case interviews and leading Mind Nutrients Thursday casing sprints.',
  },
  {
    name: 'Rhea K.',
    initials: 'RK',
    role: 'Undergrad Lead • Delhi Chapter',
    match: '96% Peer',
    bio: 'Hosts weekend JAM 2.0 speaking clashes and helps newcomers prepare for their first 2-minute stage talk.',
  },
  {
    name: 'Tanvi M.',
    initials: 'TM',
    role: 'Core Committee • Connect Circle',
    match: '91% Peer',
    bio: 'Coordinates Mystery Audit field teams and Sunday Connect Circle wellness mixers for students.',
  },
];

export default function OpportunityMatcher() {
  const [step, setStep] = useState(1);
  const [stream, setStream] = useState('undergrad');
  const [interests, setInterests] = useState(['speaking', 'audits']);
  const [skills, setSkills] = useState(['communication', 'research']);
  const [pace, setPace] = useState('consistent');

  const toggleInterest = (key) => {
    setInterests((prev) => {
      if (prev.includes(key)) {
        return prev.length > 1 ? prev.filter((k) => k !== key) : prev;
      }
      return [...prev, key];
    });
  };

  const toggleSkill = (key) => {
    setSkills((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const resetAll = () => {
    setStep(1);
    setStream('undergrad');
    setInterests(['speaking', 'audits']);
    setSkills(['communication', 'research']);
    setPace('consistent');
  };

  const scoredMatches = CATALOG.map((item) => {
    let score = 74;
    if (item.streams.includes(stream)) score += 10;
    item.interests.forEach((i) => {
      if (interests.includes(i)) score += 7;
    });
    item.skills.forEach((s) => {
      if (skills.includes(s)) score += 4;
    });
    if (pace === 'consistent') score += 2;
    return { ...item, score: Math.min(99, score) };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  return (
    <main id="matcher-workspace" className="flex-1">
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
              <span className="font-label text-label-md text-primary">
                AI Opportunity Matcher &amp; Circle Finder
              </span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Find Your Perfect Circle &amp; Live Track
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Select your academic stream, upskilling priorities, and current skills. Our matcher scores every Live Project, Fluency Batch, Workshop, and Circle for your immediate goals.
            </p>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-muted text-on-surface border border-outline hover:border-primary font-label text-label-lg self-start transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              refresh
            </span>
            <span>Reset Selections</span>
          </button>
        </div>
      </section>

      {/* Step-by-Step Discovery Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive 3-Step Builder */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Step Progress Bar */}
            <div
              className="bg-surface-card border border-outline rounded-md p-2 grid grid-cols-3 gap-2"
              role="tablist"
              aria-label="Discovery steps"
            >
              {[
                { num: 1, label: 'Stream' },
                { num: 2, label: 'Interests' },
                { num: 3, label: 'Skills & Pace' },
              ].map((t) => {
                const active = step === t.num;
                return (
                  <button
                    key={t.num}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStep(t.num)}
                    className={
                      active
                        ? 'step-tab flex items-center justify-center gap-2 px-3 py-2.5 rounded bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change'
                        : 'step-tab flex items-center justify-center gap-2 px-3 py-2.5 rounded text-on-surface-variant hover:bg-surface-muted font-label text-label-md transition-colors duration-state-change'
                    }
                  >
                    <span className="font-mono text-mono-md">0{t.num}</span>
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Step 1: Stream & Current Profile */}
            {step === 1 && (
              <div className="bg-surface-card border border-outline rounded-md p-6 lg:p-8 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-primary uppercase tracking-wider">
                    Step 1 of 3
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    What is your current academic or career stream?
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Choose the profile that best reflects where you are right now.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {STREAMS.map((s) => {
                    const active = stream === s.key;
                    return (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => setStream(s.key)}
                        className={
                          active
                            ? 'text-left p-4 rounded border-2 border-primary bg-primary-container flex items-center justify-between gap-4 transition-colors duration-state-change'
                            : 'text-left p-4 rounded border border-outline bg-surface hover:border-primary flex items-center justify-between gap-4 transition-colors duration-state-change'
                        }
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-title text-title-md text-on-surface">{s.title}</span>
                          <span className="font-body text-body-sm text-on-surface-variant">
                            {s.desc}
                          </span>
                        </div>
                        <span
                          className={`material-symbols-outlined text-title-lg ${
                            active ? 'text-primary' : 'text-on-surface-variant'
                          }`}
                          aria-hidden="true"
                        >
                          {active ? 'check_circle' : 'radio_button_unchecked'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-outline flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                  >
                    <span>Continue to Interests</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Upskilling Interests */}
            {step === 2 && (
              <div className="bg-surface-card border border-outline rounded-md p-6 lg:p-8 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-primary uppercase tracking-wider">
                    Step 2 of 3
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    What are your top upskilling interests?
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Select up to 3 areas you want to prioritize over the next 60 days.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INTERESTS.map((item) => {
                    const active = interests.includes(item.key);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleInterest(item.key)}
                        className={
                          active
                            ? 'text-left p-4 rounded border-2 border-primary bg-primary-container flex flex-col gap-1.5 transition-colors duration-state-change'
                            : 'text-left p-4 rounded border border-outline bg-surface hover:border-primary flex flex-col gap-1.5 transition-colors duration-state-change'
                        }
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`material-symbols-outlined text-title-lg ${
                              active ? 'text-primary' : 'text-on-surface-variant'
                            }`}
                            aria-hidden="true"
                          >
                            {item.icon}
                          </span>
                          <span
                            className={`material-symbols-outlined text-title-md ${
                              active ? 'text-primary' : 'text-on-surface-variant'
                            }`}
                            aria-hidden="true"
                          >
                            {active ? 'check_box' : 'check_box_outline_blank'}
                          </span>
                        </div>
                        <span className="font-title text-title-md text-on-surface">
                          {item.title}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {item.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-outline flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-muted font-label text-label-lg"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_back
                    </span>
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                  >
                    <span>Continue to Skills</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Current Skills & Weekly Commitment */}
            {step === 3 && (
              <div className="bg-surface-card border border-outline rounded-md p-6 lg:p-8 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-primary uppercase tracking-wider">
                    Step 3 of 3
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Your skills &amp; weekly availability
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Tag skills you already bring so we can match you with complementary peer teams.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-lg text-on-surface">
                    Select Existing Skills
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SKILLS.map((sk) => {
                      const active = skills.includes(sk.key);
                      return (
                        <button
                          key={sk.key}
                          type="button"
                          onClick={() => toggleSkill(sk.key)}
                          className={
                            active
                              ? 'px-3.5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change'
                              : 'px-3.5 py-2 rounded-full bg-surface-muted text-on-surface border border-outline hover:border-primary font-label text-label-md transition-colors duration-state-change'
                          }
                        >
                          {sk.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-lg text-on-surface">
                    Weekly Commitment
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PACES.map((p) => {
                      const active = pace === p.key;
                      return (
                        <button
                          key={p.key}
                          type="button"
                          onClick={() => setPace(p.key)}
                          className={
                            active
                              ? 'text-left p-3.5 rounded border-2 border-primary bg-primary-container transition-colors duration-state-change'
                              : 'text-left p-3.5 rounded border border-outline bg-surface hover:border-primary transition-colors duration-state-change'
                          }
                        >
                          <div className="font-label text-label-lg text-on-surface">{p.title}</div>
                          <div className="font-body text-body-sm text-on-surface-variant">
                            {p.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-outline flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-muted font-label text-label-lg"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_back
                    </span>
                    <span>Back</span>
                  </button>
                  <a
                    href="#matched-results"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                  >
                    <span>View Final Matches</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      done_all
                    </span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Live Personalized Recommendations */}
          <div id="matched-results" className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-surface-muted border border-outline rounded-md p-5 flex items-center justify-between gap-4">
              <div>
                <span className="font-label text-label-md text-primary uppercase tracking-wider">
                  Live Recommendation Engine
                </span>
                <h2 className="font-title text-title-lg text-on-surface">Your Curated Matches</h2>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md tabular-nums">
                {scoredMatches.length} Matches
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {scoredMatches.map((item) => (
                <article
                  key={item.id}
                  className="bg-surface-card border border-outline rounded-md p-5 shadow-sm flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded bg-surface-muted border border-outline font-label text-label-md text-on-surface-variant">
                      {item.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md tabular-nums">
                      {item.score}% Match
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{item.desc}</p>
                  <div className="pt-3 border-t border-outline flex items-center justify-between">
                    <span className="font-label text-label-md text-primary">
                      100% Free for Students
                    </span>
                    {item.externalUrl ? (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label text-label-lg text-on-surface hover:text-primary inline-flex items-center gap-1"
                      >
                        <span>{item.cta}</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </a>
                    ) : (
                      <Link
                        to={item.to}
                        className="font-label text-label-lg text-on-surface hover:text-primary inline-flex items-center gap-1"
                      >
                        <span>{item.cta}</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Active Peers Matching Profile */}
      <section className="bg-surface-muted border-t border-outline py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Peer Connections
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Active Peers Matching Your Profile
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Connect casually on WhatsApp to discuss upskilling or attend a weekend table together.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {ACTIVE_PEERS.map((peer) => (
              <article
                key={peer.name}
                className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col justify-between gap-5 h-full"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="w-11 h-11 rounded-full bg-primary-container text-primary inline-flex items-center justify-center font-headline text-title-md font-bold border border-outline shrink-0"
                      >
                        {peer.initials}
                      </span>
                      <div>
                        <h3 className="font-title text-title-md text-on-surface">{peer.name}</h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {peer.role}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md tabular-nums">
                      {peer.match}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">{peer.bio}</p>
                </div>
                <footer className="pt-4 border-t border-outline flex items-center justify-between">
                  <span className="font-label text-label-md text-primary">Online Now</span>
                  <a
                    href={`${EXTERNAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                      `Hey ${peer.name}! I saw you are active on the InteractUp online matches directory. I'm also upskilling here, let's connect!`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-lg text-on-surface hover:text-primary"
                  >
                    Say Hello →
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
