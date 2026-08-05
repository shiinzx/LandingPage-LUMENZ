import { useState } from 'react';
import { PRODUCTS } from '../data/products';
import PolaroidCard from '../components/ui/PolaroidCard';
import PillButton from '../components/ui/PillButton';
import SectionTitle from '../components/ui/SectionTitle';

const FILTERS = ['All', 'Bracelets', 'Rings', 'Necklaces', 'Phone Charms', 'Accessories'];

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeFilter.toLowerCase().replace(' ', '-'));

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="Our Shop" subtitle="Semua koleksi perhiasan handmade" />
      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {FILTERS.map((f) => (
          <PillButton key={f} primary={activeFilter === f} onClick={() => setActiveFilter(f)}>
            {f}
          </PillButton>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '20px' }}>
        {filtered.map((p) => (
          <PolaroidCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}