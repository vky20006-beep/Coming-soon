'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '@/data/gallery';
import { useRevealEffect } from '@/hooks/useReveal';
import type { GalleryFilter, GalleryItem } from '@/types';

function Lightbox({
  images,
  image,
  onClose,
  onPrevious,
  onNext,
}: {
  images: GalleryItem[];
  image: GalleryItem;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrevious();
      if (event.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onNext, onPrevious]);

  return (
    <div
      className="lightbox is-open"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onClick={onClose}
    >
      <button className="lightbox__close" type="button" aria-label="Close lightbox" onClick={onClose}>×</button>
      <button className="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); onPrevious(); }}>‹</button>
      <button className="lightbox__nav lightbox__nav--next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); onNext(); }}>›</button>
      <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
        <Image className="lightbox__img" src={image.src} alt={image.alt} width={1200} height={800} sizes="90vw" priority />
        <p className="lightbox__caption">{image.alt}</p>
        <span className="sr-only">Image {images.indexOf(image) + 1} of {images.length}</span>
      </div>
    </div>
  );
}

export function Gallery() {
  useRevealEffect();
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleImages = useMemo(
    () => filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((image) => image.sport === filter),
    [filter],
  );
  const selectedImage = selectedIndex === null ? null : visibleImages[selectedIndex];

  const changeFilter = (nextFilter: GalleryFilter) => {
    setFilter(nextFilter);
    setSelectedIndex(null);
  };

  const moveLightbox = (direction: -1 | 1) => {
    setSelectedIndex((current) => {
      if (current === null) return current;
      return (current + direction + visibleImages.length) % visibleImages.length;
    });
  };

  return (
    <section className="section section--dark grain" id="gallery">
      <div className="container">
        <div className="section__header section__header--left reveal">
          <span className="section__label">In action</span>
          <h2 className="section__title">The moments that matter<span className="accent-dot">.</span></h2>
        </div>
        <div className="gallery__filters reveal" aria-label="Filter gallery">
          {GALLERY_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter-btn ${filter === item.id ? 'is-active' : ''}`}
              aria-pressed={filter === item.id}
              onClick={() => changeFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="gallery__grid stagger">
          {visibleImages.map((image, index) => (
            <button
              key={image.src}
              className="gallery__item reveal is-visible"
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open ${image.alt}`}
            >
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, 25vw" />
              <span className="gallery__item-overlay" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
              </span>
            </button>
          ))}
        </div>
      </div>
      {selectedImage && (
        <Lightbox
          images={visibleImages}
          image={selectedImage}
          onClose={() => setSelectedIndex(null)}
          onPrevious={() => moveLightbox(-1)}
          onNext={() => moveLightbox(1)}
        />
      )}
    </section>
  );
}
