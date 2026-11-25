import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import BenefitsSection from '@/components/home/BenefitsSection';
import MenuSection from '@/components/home/MenuSection';
import CtaBannerSection from '@/components/home/CtaBannerSection';
import ReviewsAndSocialSection from '@/components/home/ReviewsAndSocialSection';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <BenefitsSection />
        <MenuSection />
        <CtaBannerSection />
        <ReviewsAndSocialSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
