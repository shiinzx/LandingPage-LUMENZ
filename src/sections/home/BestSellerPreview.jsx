import { Link } from 'react-router-dom';
import { PRODUCTS } from '../../data/products';
import PolaroidCard from '../../components/ui/PolaroidCard';
import PillButton from '../../components/ui/PillButton';
import SectionTitle from '../../components/ui/SectionTitle';

export default function BestSellerPreview() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', color: 'var(--p6)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            Best Seller <span style={{ fontSize: '18px' }}>💖</span>
          </h2>
          <p style={{ color: 'var(--tl)', fontSize: '13px' }}>Produk favorite pilihan girls Lumé ✦</p>
        </div>
        <Link to="/bestseller">
          <PillButton>View All →</PillButton>
        </Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '20px', marginBottom: '50px' }}>
        {PRODUCTS.slice(0, 5).map((p) => (
          <PolaroidCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}