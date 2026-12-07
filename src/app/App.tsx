import { Navigation } from '@/app/components/Navigation';
import { Hero } from '@/app/components/Hero';
import { About } from '@/app/components/About';
import { Services } from '@/app/components/Services';
import { VideoSection } from '@/app/components/VideoSection';
import { PhotoGallery } from '@/app/components/PhotoGallery';
import { Contact } from '@/app/components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <VideoSection />
      <PhotoGallery />
      <Contact />
    </div>
  );
}
