import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HighJewelrySection from "@/components/HighJewelrySection";
import FallCollectionSection from "@/components/FallCollectionSection";
import NewInStoreSection from "@/components/NewInStoreSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
    return (
        <main className="min-h-screen bg-cream-50 flex flex-col">
            <Header />
            <HeroSection />
            <HighJewelrySection />
            <FallCollectionSection />
            <NewInStoreSection />
            <FooterSection />
        </main>
    );
}
