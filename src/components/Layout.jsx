import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import JoinModal from './JoinModal';

export default function Layout({ children, isHomepage = false }) {
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div
      className={`min-h-screen flex flex-col ${isHomepage ? 'homepage-bento' : ''}`}
      data-open-join-modal="true"
    >
      <Navbar onOpenJoinModal={() => setJoinModalOpen(true)} />
      {typeof children === 'function'
        ? children({ openJoinModal: () => setJoinModalOpen(true) })
        : children}
      <Footer />
      <JoinModal isOpen={joinModalOpen} onClose={() => setJoinModalOpen(false)} />
    </div>
  );
}
