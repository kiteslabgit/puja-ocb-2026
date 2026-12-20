import { useCallback, useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { InvitationSection } from './components/sections/InvitationSection';
import { ScheduleSection } from './components/sections/ScheduleSection';
import { DiscussionSection } from './components/sections/DiscussionSection';
import { LivestreamSection } from './components/sections/LivestreamSection';
import { MantrasSection } from './components/sections/MantrasSection';
import { HeritagePreviewSection } from './components/sections/HeritagePreviewSection';
import { MediaGallerySection } from './components/sections/MediaGallerySection';
import { VideoGallerySection } from './components/sections/VideoGallerySection';
import { PublicationsSection } from './components/sections/PublicationsSection';
import { CommitteeSection } from './components/sections/CommitteeSection';
import { InTheMediaSection } from './components/sections/InTheMediaSection';
import { HeritageTimelinePage } from './pages/HeritageTimelinePage';
import { ExecutiveCommitteePage } from './pages/ExecutiveCommitteePage';
import { PhotoGalleryPage } from './pages/PhotoGalleryPage';
import { VideoGalleryPage } from './pages/VideoGalleryPage';

function resolveRouteFromLocation() {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/heritage-timeline' || path === '/timeline' || path === '/heritage') {
    return 'heritage-timeline';
  }
  if (path === '/executive-committee' || path === '/committee') {
    return 'executive-committee';
  }
  if (path === '/photo-gallery' || path === '/gallery' || path === '/photos') {
    return 'photo-gallery';
  }
  if (path === '/video-gallery' || path === '/videos') {
    return 'video-gallery';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(resolveRouteFromLocation);
  const [pendingScrollId, setPendingScrollId] = useState(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (currentPage === 'home' && pendingScrollId) {
      const targetId = pendingScrollId;
      setPendingScrollId(null);
      requestAnimationFrame(() => {
        if (targetId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, [currentPage, pendingScrollId]);

  const handleNavigate = useCallback(
    (item) => {
      if (item.type === 'page') {
        const targetPath = `/${item.id}`;
        if (window.location.pathname !== targetPath) {
          window.history.pushState({}, '', targetPath);
        }
        setCurrentPage(item.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Section on Home Page
      if (currentPage !== 'home') {
        const nextUrl = item.id === 'top' ? '/' : `/#${item.id}`;
        window.history.pushState({}, '', nextUrl);
        setPendingScrollId(item.id);
        setCurrentPage('home');
      } else if (item.id === 'top') {
        window.history.pushState({}, '', '/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.history.replaceState({}, '', `/#${item.id}`);
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [currentPage]
  );

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main className="flex-1">
          {currentPage === 'heritage-timeline' ? (
            <HeritageTimelinePage onNavigate={handleNavigate} />
          ) : currentPage === 'executive-committee' ? (
            <ExecutiveCommitteePage onNavigate={handleNavigate} />
          ) : currentPage === 'photo-gallery' ? (
            <PhotoGalleryPage onNavigate={handleNavigate} />
          ) : currentPage === 'video-gallery' ? (
            <VideoGalleryPage onNavigate={handleNavigate} />
          ) : (
            <>
              <HeroSection />
              <InvitationSection />
              <ScheduleSection />
              <DiscussionSection />
              <LivestreamSection />
              <MantrasSection />
              <HeritagePreviewSection
                onOpenHeritagePage={() =>
                  handleNavigate({ id: 'heritage-timeline', type: 'page' })
                }
              />
              <MediaGallerySection
                onOpenPhotoGalleryPage={() =>
                  handleNavigate({ id: 'photo-gallery', type: 'page' })
                }
              />
              <VideoGallerySection
                onOpenVideoGalleryPage={() =>
                  handleNavigate({ id: 'video-gallery', type: 'page' })
                }
              />
              <PublicationsSection />
              <CommitteeSection
                onOpenCommitteePage={() =>
                  handleNavigate({ id: 'executive-committee', type: 'page' })
                }
              />
              <InTheMediaSection />
            </>
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </LanguageProvider>
  );
}
