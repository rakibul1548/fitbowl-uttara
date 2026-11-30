import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import BenefitsSection from '@/components/home/BenefitsSection';
import MenuSection from '@/components/home/MenuSection';
import CtaBannerSection from '@/components/home/CtaBannerSection';
import SocialGallerySection from '@/components/home/SocialGallerySection';
import ReviewsSection from '@/components/home/ReviewsSection';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <MenuSection />
        <BenefitsSection />
        <AboutSection />
        <CtaBannerSection />
        <SocialGallerySection />
        <ReviewsSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
