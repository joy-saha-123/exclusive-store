import HeroSection from "@/components/home/HeroSection";
import FlashSales from "@/components/home/FlashSales";
import CategorySection from "@/components/home/CategorySection";
import BestSelling from "@/components/home/BestSelling";
import MusicBanner from "@/components/home/MusicBanner";
import ExploreProducts from "@/components/home/ExploreProducts";
import NewArrival from "@/components/home/NewArrival";
import Services from "@/components/home/Services";
import BestSellingProducts from "@/components/home/BestSellingProducts.jsx";


export default function HomePage() {
  return (
    <main className="mx-auto max-w-[1170px] px-4 pb-20">
      <HeroSection />
      <FlashSales />
      <CategorySection />
      <BestSelling />
      <BestSellingProducts/>
      <MusicBanner />
      <ExploreProducts />
      <NewArrival />
      <Services />
    </main>
  );
}