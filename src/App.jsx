import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/Layout';
import LogoIntro from './components/LogoIntro';
import HomepageBento from './pages/HomepageBento';
import EventsHub from './pages/EventsHub';
import SpeakingCoach from './pages/SpeakingCoach';
import StartupLaunchpad from './pages/StartupLaunchpad';
import OpportunityMatcher from './pages/OpportunityMatcher';
import ApplicationPortal from './pages/ApplicationPortal';
import GrowthDashboard from './pages/GrowthDashboard';
import AboutCommittee from './pages/AboutCommittee';
import { ROUTE_PATHS } from './data/interactupData';

const PAGE_TITLES = {
  [ROUTE_PATHS.home]: 'InteractUp — Your Voice, Your Ideas, Your Future',
  [ROUTE_PATHS.events]: 'Smart Event Discovery & Competitions — InteractUp',
  [ROUTE_PATHS.speakingCoach]: '30-Second AI Speaking Coach — InteractUp',
  [ROUTE_PATHS.startupLaunchpad]: 'Startup Launchpad & Co-Founder Matching — InteractUp',
  [ROUTE_PATHS.opportunityMatcher]: 'AI Opportunity Matcher & Circle Finder — InteractUp',
  [ROUTE_PATHS.applicationPortal]: 'Centralized Application Portal & 13+ Communities — InteractUp',
  [ROUTE_PATHS.growthDashboard]: 'Student Growth Dashboard & Streak Ladder — InteractUp',
  [ROUTE_PATHS.about]: 'About, Live Corporate Projects & National Core Committee — InteractUp',
};

function DocumentTitleUpdater() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES[ROUTE_PATHS.home];
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <LogoIntro />
      <DocumentTitleUpdater />
      <Routes>
        <Route
          path={ROUTE_PATHS.home}
          element={
            <Layout isHomepage>
              <HomepageBento />
            </Layout>
          }
        />
        <Route
          path={ROUTE_PATHS.events}
          element={
            <Layout>
              <EventsHub />
            </Layout>
          }
        />
        <Route
          path={ROUTE_PATHS.speakingCoach}
          element={
            <Layout>
              <SpeakingCoach />
            </Layout>
          }
        />
        <Route
          path={ROUTE_PATHS.startupLaunchpad}
          element={
            <Layout>
              <StartupLaunchpad />
            </Layout>
          }
        />
        <Route
          path={ROUTE_PATHS.opportunityMatcher}
          element={
            <Layout>
              <OpportunityMatcher />
            </Layout>
          }
        />
        <Route
          path={ROUTE_PATHS.applicationPortal}
          element={
            <Layout>
              <ApplicationPortal />
            </Layout>
          }
        />
        <Route
          path={ROUTE_PATHS.growthDashboard}
          element={
            <Layout>
              <GrowthDashboard />
            </Layout>
          }
        />
        <Route
          path={ROUTE_PATHS.about}
          element={
            <Layout>
              {({ openJoinModal }) => (
                <AboutCommittee onOpenJoinModal={openJoinModal} />
              )}
            </Layout>
          }
        />
        <Route path="*" element={<Navigate to={ROUTE_PATHS.home} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
