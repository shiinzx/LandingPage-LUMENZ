import Hero from '../sections/home/Hero';
import FeatureBar from '../sections/home/FeatureBar';
import CategoryGrid from '../sections/home/CategoryGrid';
import BestSellerPreview from '../sections/home/BestSellerPreview';
import CustomCTA from '../sections/home/CustomCTA';
import ReviewInstagram from '../sections/home/ReviewInstagram';
import SectionTitle from '../components/ui/SectionTitle';

export default function HomePage() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      <Hero />
      <FeatureBar />
      <SectionTitle title="Shop by Category" subtitle="Temukan perhiasan favoritmu" />
      <CategoryGrid />
      <BestSellerPreview />
      <CustomCTA />
      <ReviewInstagram />
    </div>
  );
}