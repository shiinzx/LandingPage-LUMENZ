import { PRODUCTS } from '../data/products';
import PolaroidCard from '../components/ui/PolaroidCard';
import SectionTitle from '../components/ui/SectionTitle';

export default function BestSellerPage() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="Best Sellers" subtitle="Produk paling diminati bulan ini" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '20px' }}>
        {PRODUCTS.slice(0, 6).map((p, i) => (
          <PolaroidCard key={p.id} product={{ ...p, badge: `#${i + 1}` }} />
        ))}
      </div>
    </div>
  );
}