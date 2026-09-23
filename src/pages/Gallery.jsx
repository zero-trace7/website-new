import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, ChevronLeft, ChevronRight, Image } from 'lucide-react';
import { useApi } from '../hooks/useApi.js';

export default function Gallery() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const { data: gallery, loading } = useApi('/api/gallery');

  const defaultGallery = [
    { _id: '1', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600', title: 'کلاس درس', titleEn: 'Classroom', category: 'آموزش', categoryEn: 'Education' },
    { _id: '2', image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600', title: 'کتابخانه', titleEn: 'Library', category: 'تسهیلات', categoryEn: 'Facilities' },
    { _id: '3', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600', title: 'زمین ورزشی', titleEn: 'Sports Field', category: 'ورزش', categoryEn: 'Sports' },
    { _id: '4', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600', title: 'آزمایشگاه', titleEn: 'Laboratory', category: 'آموزش', categoryEn: 'Education' },
    { _id: '5', image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600', title: 'جشن فارغ‌التحصیلی', titleEn: 'Graduation Ceremony', category: 'مناسبت', categoryEn: 'Events' },
    { _id: '6', image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600', title: 'هنر دانش‌آموزان', titleEn: 'Student Art', category: 'هنر', categoryEn: 'Art' },
  ];

  const list = (gallery && gallery.length > 0) ? gallery : defaultGallery;
  const categories = ['all', ...new Set(list.map(i => isFa ? i.category : i.categoryEn || i.category))];
  const filtered = filter === 'all' ? list : list.filter(i => (isFa ? i.category : i.categoryEn || i.category) === filter);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prev = (e) => { e.stopPropagation(); setLightbox((lightbox - 1 + filtered.length) % filtered.length); };
  const next = (e) => { e.stopPropagation(); setLightbox((lightbox + 1) % filtered.length); };

  return (
    <div>
      <div className="page-hero">
        <div className="relative">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-4">
            {isFa ? 'گالری تصاویر' : 'Photo Gallery'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">{t('gallery.title')}</h1>
          <p className="text-lg text-blue-200/80 max-w-lg mx-auto leading-relaxed">{t('gallery.subtitle')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filter pills */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === cat
                    ? 'bg-primary-700 dark:bg-primary-500 text-white shadow-md shadow-primary-200 dark:shadow-primary-500/30'
                    : 'bg-surface-sunken text-body hover:bg-border-subtle'
                }`}
              >
                {cat === 'all' ? t('gallery.all') : cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-[3px] border-primary-200 dark:border-primary-500/30 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-surface-sunken rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Image className="w-7 h-7 text-body-faint" />
              </div>
              <p className="text-body-muted">{t('gallery.noImages')}</p>
            </div>
          ) : (
            <div className="gallery-grid">
              {filtered.map((item, idx) => (
                <div key={item._id} className="gallery-item" onClick={() => openLightbox(idx)}>
                  <img src={item.image} alt="" loading="lazy" />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/35 transition-all duration-300 flex items-end z-10">
                    <div className="w-full p-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" style={{ opacity: 0 }} onMouseEnter={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }} onMouseLeave={e => { e.currentTarget.style.opacity = '0'; e.currentTarget.style.transform = 'translateY(8px)'; }}>
                      {item.title && (
                        <p className="text-white text-sm font-medium">
                          {isFa ? item.title : item.titleEn || item.title}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button
            onClick={prev}
            className="absolute start-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/[.06] hover:bg-white/[.15] rounded-full flex items-center justify-center text-white transition-colors z-10 backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="max-w-4xl max-h-full p-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightbox].image}
              alt=""
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />
            {filtered[lightbox].title && (
              <p className="text-white/80 text-center mt-4 text-sm">
                {isFa ? filtered[lightbox].title : filtered[lightbox].titleEn || filtered[lightbox].title}
              </p>
            )}
          </div>
          <button
            onClick={next}
            className="absolute end-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/[.06] hover:bg-white/[.15] rounded-full flex items-center justify-center text-white transition-colors z-10 backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            onClick={closeLightbox}
            className="absolute top-4 end-4 w-10 h-10 bg-white/[.06] hover:bg-white/[.15] rounded-full flex items-center justify-center text-white transition-colors backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 inset-x-0 text-center text-white/50 text-xs">
            {lightbox + 1} / {filtered.length}
          </div>
        </div>
      )}
    </div>
  );
}
