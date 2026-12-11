import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../data/interactupData';

// Authentication is not configured in this standalone frontend build.
// Real member dashboard data must remain inaccessible until Firebase Authentication
// (Email/Password) and Firestore user records are connected.
const IS_AUTH_CONFIGURED = false;

const TIERS = [
  { name: 'Bronze 2', sub: 'Level 2' },
  { name: 'Bronze 1', sub: 'Level 1' },
  { name: 'Silver 2', sub: 'Level 2' },
  { name: 'Silver 1', sub: 'Level 1' },
  { name: 'Gold 2', sub: 'Level 2' },
  { name: 'Gold 1', sub: 'Level 1 (Max)' },
];

const POST_TEMPLATES = {
  fluency: (note) =>
    `Four weeks ago, impromptu speaking felt intimidating. Today, I completed another live Fluency Debate Session with InteractUp: ${note}\n\nGrateful for a zero-ego peer circle that rewards consistency. #InteractUp #PublicSpeaking #StudentLeadership`,
  certificate: (note) =>
    `Milestone unlocked: Just earned my verified InteractUp Streak Rewards Certificate! ${note}\n\nEvery debate and casing sprint compounds when you show up every week. #InteractUp #VerifiedGrowth #Leadership`,
  casing: (note) =>
    `Wrapped up a collaborative corporate casing challenge with my InteractUp peer pod: ${note}\n\nNothing sharpens structured thinking faster than solving real problems in groups of 3. #CaseStudy #InteractUp #MBA`,
  wellness: (note) =>
    `Placements and exams get intense—having a genuine support circle changes everything. ${note}\n\nThankful for the Connect Circle community at InteractUp. #MentalWellness #PeerSupport #InteractUp`,
  startup: (note) =>
    `Pitched an early-stage product milestone at the InteractUp Startup Launchpad: ${note}\n\nHonest peer feedback beats theory every single time. #StartupLaunchpad #Builders #InteractUp`,
};

export default function GrowthDashboard() {
  // Member session state (remains null/false until real Firebase Auth succeeds)
  const [authenticatedUser] = useState(null);

  // Login Gate form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginNotice, setLoginNotice] = useState('');

  // Public interactive demo state (explicitly separated from member-only data)
  const [showDemoTools, setShowDemoTools] = useState(false);
  const [currentTierIndex, setCurrentTierIndex] = useState(3);
  const [winStreak, setWinStreak] = useState(4);
  const [simMessage, setSimMessage] = useState(
    'Demo state: Silver 1 (Sample Streak: 4). Test Win or Lose Match to preview the pause-on-loss system.'
  );

  const [accomplishment, setAccomplishment] = useState('fluency');
  const [winNote, setWinNote] = useState(
    'Spoke for 2 minutes impromptu on campus sustainability without freezing once.'
  );
  const [previewText, setPreviewText] = useState(
    POST_TEMPLATES.fluency(
      'Spoke for 2 minutes impromptu on campus sustainability without freezing once.'
    )
  );
  const [copyStatus, setCopyStatus] = useState('Ready to share');

  const activeTier = TIERS[currentTierIndex];

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!IS_AUTH_CONFIGURED) {
      setLoginNotice(
        'Sign-in cannot be completed: Firebase Authentication is not configured in this project yet. Add the Firebase SDK and project credentials (API Key, Auth Domain, Project ID) to authenticate real member accounts.'
      );
    }
  };

  const handleWin = () => {
    const nextStreak = winStreak + 1;
    setWinStreak(nextStreak);
    if (currentTierIndex < TIERS.length - 1) {
      const nextIdx = currentTierIndex + 1;
      setCurrentTierIndex(nextIdx);
      setSimMessage(
        `Demo victory recorded! Promoted to ${TIERS[nextIdx].name} (Sample Streak: ${nextStreak}).`
      );
    } else {
      setSimMessage(
        `Demo victory recorded at Gold 1 Max! Sample Streak extended to ${nextStreak}.`
      );
    }
  };

  const handleLose = () => {
    setSimMessage(
      `Demo match paused at ${activeTier.name}. Saved rank is protected—next win resumes from here.`
    );
  };

  const handleReset = () => {
    setCurrentTierIndex(3);
    setWinStreak(4);
    setSimMessage(
      'Demo state: Silver 1 (Sample Streak: 4). Test Win or Lose Match to preview the pause-on-loss system.'
    );
  };

  const handleGeneratePost = () => {
    const note =
      winNote.trim() || 'Showed up and delivered a strong 2-minute session.';
    setPreviewText(POST_TEMPLATES[accomplishment](note));
    setCopyStatus('Updated preview');
  };

  const handleCopyPost = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(previewText).catch(() => {});
    setCopyStatus('Copied to clipboard!');
  };

  // Protected Member Dashboard (only rendered after real authentication)
  if (authenticatedUser) {
    return (
      <main id="growth-hub" className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="font-headline text-headline-lg text-on-surface">
            {authenticatedUser.name} — Growth &amp; Streak Hub
          </h1>
        </section>
      </main>
    );
  }

  return (
    <main id="growth-hub" className="flex-1">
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
                Member Portal &amp; Growth Hub
              </span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Member Login Required for Personal Dashboard
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Personal growth metrics, verified LinkedIn certificates, and activity logs are member-only and hidden until you sign in with verified InteractUp credentials.
            </p>
          </div>

          <span className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container border border-outline font-label text-label-md">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              lock
            </span>
            <span>Authentication Required</span>
          </span>
        </div>
      </section>

      {/* Login Gate + Backend Status */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 6 Columns: Member Login Form */}
          <article className="lg:col-span-6 bg-surface-card border border-outline rounded-md p-6 lg:p-8 shadow-sm flex flex-col gap-5">
            <div>
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                InteractUp Team &amp; Member Access
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                Sign In to Your Growth Dashboard
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mt-1">
                Matches the original interactup.in authentication flow using Firebase Email &amp; Password sign-in.
              </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleLoginSubmit}>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="portal-email" className="font-label text-label-md text-on-surface">
                  InteractUp Email
                </label>
                <input
                  id="portal-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@interactup.in"
                  className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="portal-password" className="font-label text-label-md text-on-surface">
                  Password
                </label>
                <input
                  id="portal-password"
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                />
              </div>

              {loginNotice && (
                <div
                  role="status"
                  className="p-3.5 rounded bg-secondary-container text-on-secondary-container border border-outline font-body text-body-sm"
                >
                  {loginNotice}
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  lock_open
                </span>
                <span>Sign In to Dashboard</span>
              </button>
            </form>
          </article>

          {/* Right 6 Columns: Protected Content & Backend Setup Requirements */}
          <article className="lg:col-span-6 bg-surface-card border border-outline rounded-md p-6 lg:p-8 shadow-sm flex flex-col gap-5">
            <div>
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Protected Member Data &amp; Setup Status
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                What Unlocks After Authentication
              </h2>
            </div>

            <ul className="flex flex-col gap-3">
              <li className="p-3.5 rounded bg-surface-muted border border-outline flex items-start gap-3">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                  shield_lock
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-label-lg text-on-surface">
                    Personal Profile, Activities &amp; Credential Vault
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Locked until verified login—no unauthenticated visitor can view member records, streak history, or certificate IDs.
                  </span>
                </div>
              </li>
              <li className="p-3.5 rounded bg-surface-muted border border-outline flex items-start gap-3">
                <span className="material-symbols-outlined text-title-md text-warning shrink-0 mt-0.5" aria-hidden="true">
                  settings
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-label-lg text-on-surface">
                    Required Backend Setup (Not Yet Configured)
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Install the <code className="font-mono text-mono-md">firebase</code> SDK and configure Firebase Authentication (Email/Password) plus Firestore rules matching the live InteractUp project.
                  </span>
                </div>
              </li>
            </ul>

            <div className="pt-2 border-t border-outline flex flex-wrap items-center justify-between gap-3">
              <span className="font-body text-body-sm text-on-surface-variant">
                Public interactive tools can be tested separately in demo mode:
              </span>
              <button
                type="button"
                onClick={() => setShowDemoTools((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-muted text-on-surface border border-outline-strong hover:border-primary font-label text-label-md"
              >
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  science
                </span>
                <span>{showDemoTools ? 'Hide Demo Tools' : 'Open Public Demo Tools'}</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Explicitly Labeled Public Demo Tools (Sample Data Only) */}
      {showDemoTools && (
        <section
          aria-label="Interactive Demo Preview Tools"
          className="bg-surface-muted border-t border-outline py-10 lg:py-12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-label text-label-md text-primary uppercase tracking-wider">
                  Demo Preview • Sample Data Only
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Interactive Streak Simulator &amp; LinkedIn Post Builder
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container border border-outline font-label text-label-md">
                Not a Real User Account ({activeTier.name} • Streak: {winStreak})
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 7 Columns: Streak Rewards Ladder Simulator */}
              <article className="lg:col-span-7 bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="font-label text-label-md text-primary uppercase tracking-wider">
                      Demo Simulator
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface">
                      Streak Rewards Ladder
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleWin}
                      className="px-3.5 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:opacity-95"
                    >
                      Win Match
                    </button>
                    <button
                      type="button"
                      onClick={handleLose}
                      className="px-3.5 py-2 rounded bg-surface-muted text-on-surface border border-outline-strong hover:bg-surface font-label text-label-md"
                    >
                      Lose Match
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3.5 py-2 rounded text-on-surface-variant hover:text-on-surface font-label text-label-md"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                <p className="font-body text-body-sm text-on-surface-variant">
                  Interactive preview of how the Certificate Streak System works: winning unlocks tiers while losing pauses your streak without erasing your saved rank.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TIERS.map((tier, idx) => {
                    const isCurrent = idx === currentTierIndex;
                    const isUnlocked = idx < currentTierIndex;
                    const boxClass = isCurrent
                      ? 'p-3.5 rounded border-2 border-primary bg-primary-container flex flex-col gap-1'
                      : isUnlocked
                      ? 'p-3.5 rounded border border-outline bg-surface flex flex-col gap-1'
                      : 'p-3.5 rounded border border-outline bg-surface-muted flex flex-col gap-1';
                    const statusLabel = isCurrent
                      ? 'Sample Rank'
                      : isUnlocked
                      ? 'Unlocked'
                      : 'Locked';
                    const statusClass = isCurrent ? 'text-primary' : 'text-on-surface-variant';
                    return (
                      <div key={tier.name} className={boxClass}>
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-title text-title-md text-on-surface">
                            {tier.name}
                          </span>
                          <span className={`font-label text-label-sm ${statusClass}`}>
                            {statusLabel}
                          </span>
                        </div>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {tier.sub}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="p-4 rounded bg-surface-muted border border-outline flex items-center gap-3">
                  <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                    info
                  </span>
                  <p className="font-body text-body-sm text-on-surface">{simMessage}</p>
                </div>
              </article>

              {/* Right 5 Columns: LinkedIn Portfolio Post Builder */}
              <article className="lg:col-span-5 bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col gap-5">
                <div>
                  <span className="font-label text-label-md text-primary uppercase tracking-wider">
                    Demo Tool
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    LinkedIn Portfolio Post Builder
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Draft and copy a structured LinkedIn update from your milestone.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="li-accomplishment" className="font-label text-label-md text-on-surface">
                      Select Your Accomplishment
                    </label>
                    <select
                      id="li-accomplishment"
                      value={accomplishment}
                      onChange={(e) => setAccomplishment(e.target.value)}
                      className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-sm focus:border-primary focus:ring-primary"
                    >
                      <option value="fluency">Completed weekly Fluency Debate Session</option>
                      <option value="certificate">Unlocked verified Streak Rewards Certificate</option>
                      <option value="casing">Solved a corporate case study casing challenge</option>
                      <option value="wellness">Shared a wellness milestone in Connect Circle</option>
                      <option value="startup">Pitched a co-created startup idea at Hub</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="li-win-note" className="font-label text-label-md text-on-surface">
                      Describe Your Win in 1 Sentence
                    </label>
                    <input
                      id="li-win-note"
                      type="text"
                      value={winNote}
                      onChange={(e) => setWinNote(e.target.value)}
                      className="w-full rounded border-outline-strong bg-surface text-on-surface font-body text-body-sm focus:border-primary focus:ring-primary"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleGeneratePost}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      edit_note
                    </span>
                    <span>Generate Copywriter Post</span>
                  </button>
                </div>

                <div className="p-4 rounded bg-surface-muted border border-outline flex flex-col gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-full bg-primary-container text-primary inline-flex items-center justify-center font-headline font-bold text-label-md border border-outline shrink-0"
                    >
                      IU
                    </span>
                    <div>
                      <div className="font-title text-label-lg text-on-surface">Sample Student Preview</div>
                      <div className="font-body text-body-sm text-on-surface-variant">
                        InteractUp Community
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-body-sm text-on-surface whitespace-pre-line">
                    {previewText}
                  </p>
                  <div className="pt-2 border-t border-outline flex items-center justify-between">
                    <span className="font-label text-label-md text-primary">{copyStatus}</span>
                    <button
                      type="button"
                      onClick={handleCopyPost}
                      className="px-3.5 py-1.5 rounded bg-surface-card text-on-surface border border-outline-strong hover:border-primary font-label text-label-md"
                    >
                      Copy Post
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
