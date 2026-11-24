import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import BenefitsSection from '@/components/home/BenefitsSection';
import MenuSection from '@/components/home/MenuSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import WhyChooseSection from '@/components/home/WhyChooseSection';
import SocialGallerySection from '@/components/home/SocialGallerySection';
import CtaBannerSection from '@/components/home/CtaBannerSection';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F1]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <BenefitsSection />
        <MenuSection />
        <ReviewsSection />
        <WhyChooseSection />
        <SocialGallerySection />
        <CtaBannerSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
