
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { FeaturedDeals } from '@/components/home/FeaturedDeals';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { VideoCarousel } from '@/components/home/VideoCarousel';
import { Benefits } from '@/components/home/Benefits';

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <Hero />
      <CategoryGrid />
      <FeaturedDeals />
      <VideoCarousel />
      <Benefits />
      <Footer />
    </main>
  );
}
