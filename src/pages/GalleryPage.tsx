import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { Modal } from '../components/common/Modal';
import {
  Camera,
  MapPin,
  Calendar,
  Filter,
  Maximize2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { GalleryItem } from '../types';

export const GalleryPage: React.FC = () => {
  const { gallery } = useCMS();
  const [filterCat, setFilterCat] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photographs' },
    { id: 'conferences', label: 'UN Summits & Conferences' },
    { id: 'fieldwork', label: 'Fieldwork & Embankments' },
    { id: 'speaking', label: 'Keynotes & Speeches' },
    { id: 'community', label: 'Community & Youth Hubs' }
  ];

  const filtered = gallery.filter(item => {
    if (filterCat === 'all') return true;
    return item.category === filterCat;
  });

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader as="h1"
          badge="Visual Archives"
          title="Documentary photography & field gallery"
          subtitle="Capturing frontline climate interventions, grassroots workshops across 16 districts, and international delegations."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-ivory-300">
          <div className="flex items-center gap-2 text-xs font-bold text-charcoal-500 uppercase tracking-wider mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Album:</span>
          </div>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setFilterCat(cat.id);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                filterCat === cat.id
                  ? 'bg-forest-800 text-ivory-100 shadow-sm'
                  : 'bg-white text-charcoal-700 hover:bg-ivory-100 border border-ivory-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => openLightbox(idx)}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  openLightbox(idx);
                }
              }}
              className="group bg-white rounded-2xl overflow-hidden border border-ivory-300 shadow-subtle hover:shadow-elevated transition-luxury cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-[4/3] overflow-hidden relative bg-forest-950">
                <img
                  src={item.imageUrl || undefined}
                  alt={item.imageUrl.includes("images.unsplash.com/") ? "Illustrative stock photograph" : item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="text-white text-xs flex items-center gap-1.5 font-semibold">
                    <Maximize2 className="w-4 h-4 text-gold-400" />
                    <span>View Large & Caption</span>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-charcoal-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-forest-800" />
                    {item.location}
                  </span>
                  <span className="font-mono">{item.year}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-forest-900 leading-snug group-hover:text-forest-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal-600 line-clamp-2 leading-relaxed">
                  {item.imageUrl.includes("images.unsplash.com/") ? "Illustrative photograph" : item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Accessible Lightbox Modal */}
        {currentItem && (
          <Modal
            isOpen={lightboxIndex !== null}
            onClose={closeLightbox}
            title={currentItem.title}
            badge={`${lightboxIndex! + 1} of ${filtered.length}`}
            maxWidth="max-w-4xl"
          >
            <div className="space-y-4">
              <div className="relative aspect-[16/10] bg-forest-950 rounded-xl overflow-hidden">
                <img
                  src={currentItem.imageUrl || undefined}
                  alt={currentItem.imageUrl.includes("images.unsplash.com/") ? "Illustrative stock photograph" : currentItem.title}
                  className="w-full h-full object-contain"
                />

                {/* Left/Right Buttons */}
                <button
                  type="button"
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-forest-900/80 text-white hover:bg-forest-800 transition-colors shadow-md"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-forest-900/80 text-white hover:bg-forest-800 transition-colors shadow-md"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 bg-ivory-100 rounded-xl text-xs space-y-2">
                <div className="flex items-center justify-between text-charcoal-500">
                  <span className="flex items-center gap-1 font-semibold text-forest-900">
                    <MapPin className="w-3.5 h-3.5" />
                    {currentItem.location}
                  </span>
                  <span className="font-mono">{currentItem.year}</span>
                </div>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {currentItem.imageUrl.includes("images.unsplash.com/") ? "Illustrative photograph" : currentItem.caption}
                </p>
              </div>
            </div>
          </Modal>
        )}

      </div>
    </div>
  );
};
