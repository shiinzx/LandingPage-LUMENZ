import SectionTitle from '../components/ui/SectionTitle';

const IG_ITEMS = [
  '/images/ig_1.jpg', '/images/ig_2.jpg', '/images/ig_3.jpg',
  '/images/ig_4.png', '/images/ig_5.png', '/images/ig_6.png',
  '/images/ig_7.png', '/images/ig_8.png', '/images/ig_9.png',
  '/images/ig_10.jpg', '/images/ig_11.jpg', '/images/ig_12.jpg',
];

export default function GalleryPage() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="Instagram Gallery" subtitle="Momen-momen manis dari Lumé Girls" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: '10px' }}>
        {IG_ITEMS.map((src, i) => (
          <div
            key={i}
            style={{
              aspectRatio: '1',
              borderRadius: '14px',
              cursor: 'pointer',
              transition: 'all .4s',
              position: 'relative',
              overflow: 'hidden',
              border: '2px solid #fff',
              boxShadow: '0 4px 12px rgba(0,0,0,.06)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05) rotate(2deg)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,107,148,.25)';
              e.currentTarget.style.zIndex = 2;
              e.currentTarget.querySelector('.gallery-overlay').style.opacity = 1;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,.06)';
              e.currentTarget.style.zIndex = 0;
              e.currentTarget.querySelector('.gallery-overlay').style.opacity = 0;
            }}
          >
            <img src={src} alt={`Gallery ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <div
              className="gallery-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(255,61,115,.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0,
                transition: 'opacity .3s',
                color: '#fff',
                fontSize: '16px',
              }}
            >
              ❤️ {100 + Math.floor(Math.random() * 400)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}