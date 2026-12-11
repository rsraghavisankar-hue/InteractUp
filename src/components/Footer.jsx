import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS, ROUTE_PATHS } from '../data/interactupData';

export default function Footer() {
  return (
    <footer id="footer" className="bg-primary text-on-primary border-t border-primary mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-primary-container/25">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link to={ROUTE_PATHS.home} className="flex items-center gap-2.5 shrink-0">
              <div className="w-8 h-8 rounded bg-secondary text-on-secondary flex items-center justify-center font-headline font-bold text-label-lg">
                IU
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-headline font-bold text-title-md text-on-primary">
                  InteractUp
                </span>
                <span className="font-label text-label-sm text-secondary-container">
                  Connect • Share • Grow
                </span>
              </div>
            </Link>
            <p className="font-body text-body-sm text-primary-container max-w-xs">
              A student leadership, live corporate projects &amp; skill ecosystem across 45+ campuses.
            </p>
            <span className="font-headline font-semibold text-label-lg text-secondary-container pt-1">
              Dream Big. Interact More.
            </span>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-2.5">
            <span className="font-label text-label-md text-secondary-container uppercase tracking-wider">
              Quick Navigation
            </span>
            <Link
              to={ROUTE_PATHS.home}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              Home
            </Link>
            <Link
              to={ROUTE_PATHS.events}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              Smart Event Discovery
            </Link>
            <Link
              to={ROUTE_PATHS.applicationPortal}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              Application Portal
            </Link>
            <Link
              to={ROUTE_PATHS.liveProjects}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              Live Corporate Audits
            </Link>
            <Link
              to={ROUTE_PATHS.about}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              About &amp; Core Committee
            </Link>
          </div>

          {/* Column 3: Ecosystem Tools */}
          <div className="lg:col-span-2 flex flex-col gap-2.5">
            <span className="font-label text-label-md text-secondary-container uppercase tracking-wider">
              Ecosystem Tools
            </span>
            <Link
              to={ROUTE_PATHS.speakingCoach}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              30s AI Speaking Coach
            </Link>
            <Link
              to={ROUTE_PATHS.opportunityMatcher}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              AI Opportunity Matcher
            </Link>
            <Link
              to={ROUTE_PATHS.growthDashboard}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              Growth &amp; Streak Hub
            </Link>
            <Link
              to={ROUTE_PATHS.startupLaunchpad}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              Startup Launchpad
            </Link>
          </div>

          {/* Column 4: WhatsApp & Support */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="font-label text-label-md text-secondary-container uppercase tracking-wider">
              WhatsApp &amp; Support
            </span>
            <p className="font-body text-body-sm text-primary-container">
              Have partnership or chapter queries? Reach our team directly.
            </p>
            <a
              href={EXTERNAL_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-secondary text-on-secondary font-label text-label-md hover:opacity-95 transition-opacity self-start"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Chat on WhatsApp</span>
            </a>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                to={ROUTE_PATHS.applicationPortal}
                aria-label="InteractUp Community Forum"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-primary-container/40 text-primary-container hover:bg-on-primary hover:text-primary transition-colors font-label text-label-sm"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  forum
                </span>
                <span>Community</span>
              </Link>
              <Link
                to={ROUTE_PATHS.events}
                aria-label="InteractUp Global Network"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-primary-container/40 text-primary-container hover:bg-on-primary hover:text-primary transition-colors font-label text-label-sm"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  public
                </span>
                <span>Chapters</span>
              </Link>
              <a
                href={EXTERNAL_LINKS.email}
                aria-label="Email InteractUp"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-primary-container/40 text-primary-container hover:bg-on-primary hover:text-primary transition-colors font-label text-label-sm"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  mail
                </span>
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-primary-container">
            © 2026 InteractUp Community. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="font-mono text-mono-md text-secondary-container">
              www.interactup.in
            </span>
            <Link
              to={ROUTE_PATHS.about}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
