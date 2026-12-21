import {useCallback, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BookingContactSection} from './components/BookingContactSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LightboxModal} from './components/LightboxModal';
import {PortfolioSection} from './components/PortfolioSection';
import {ServicesSection} from './components/ServicesSection';
import type {HighlightFilter, PortfolioItem, ServiceId} from './data/studio';

interface LightboxState {
  items: PortfolioItem[];
  index: number;
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<HighlightFilter>('All');
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('nail-art');
  const [referenceLook, setReferenceLook] = useState('');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const scrollToBooking = useCallback(() => {
    const target = document.getElementById('book');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceId: ServiceId) => {
      setSelectedServiceId(serviceId);
      setReferenceLook('');
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleOpenLightbox = useCallback((item: PortfolioItem, items: PortfolioItem[]) => {
    const index = items.findIndex((entry) => entry.id === item.id);
    setLightbox({items, index: index >= 0 ? index : 0});
  }, []);

  const handleBookLook = useCallback(
    (item: PortfolioItem) => {
      setSelectedServiceId(item.serviceId);
      setReferenceLook(item.title);
      setLightbox(null);
      window.setTimeout(() => {
        scrollToBooking();
      }, 60);
    },
    [scrollToBooking]
  );

  return (
    <div className="min-h-screen bg-[#faf8f7] text-[#1c191a]">
      <Header onBookClick={scrollToBooking} />

      <main>
        <HeroSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectService={handleSelectService} />
        <PortfolioSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onOpenLightbox={handleOpenLightbox}
          onSelectService={handleSelectService}
        />
        <AboutSection />
        <BookingContactSection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
          referenceLook={referenceLook}
          onClearReferenceLook={() => setReferenceLook('')}
        />
      </main>

      <Footer />

      {lightbox && (
        <LightboxModal
          items={lightbox.items}
          currentIndex={lightbox.index}
          onClose={() => setLightbox(null)}
          onNavigate={(nextIndex) => setLightbox({...lightbox, index: nextIndex})}
          onBookLook={handleBookLook}
        />
      )}
    </div>
  );
}
