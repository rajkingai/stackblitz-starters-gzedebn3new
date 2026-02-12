import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ImageLightboxProps {
  items: Array<{ name: string; imageUrl: string }>;
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const ImageLightbox: React.FC<ImageLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, items.length, onClose, onNavigate]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        onNavigate((currentIndex + 1) % items.length);
      } else {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    }
  };

  const currentItem = items[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-95 flex flex-col items-center justify-center p-4"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:text-neutral-300 transition-colors z-10"
        aria-label="Close lightbox"
      >
        <X size={32} />
      </button>

      <div className="flex items-center justify-between w-full max-w-4xl gap-4 md:gap-6">
        <button
          onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
          className="text-white hover:text-neutral-300 transition-colors flex-shrink-0"
          aria-label="Previous image"
        >
          <ChevronLeft size={32} />
        </button>

        <div className="flex-1 flex items-center justify-center min-h-[60vh]">
          <img
            src={currentItem.imageUrl}
            alt={currentItem.name}
            className="max-w-full max-h-[70vh] object-contain"
          />
        </div>

        <button
          onClick={() => onNavigate((currentIndex + 1) % items.length)}
          className="text-white hover:text-neutral-300 transition-colors flex-shrink-0"
          aria-label="Next image"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      <div className="mt-8 text-center">
        <h3 className="text-white text-xl font-light mb-4">{currentItem.name}</h3>
        <div className="text-neutral-400 text-sm">
          {currentIndex + 1} / {items.length}
        </div>
      </div>
    </div>
  );
};

export default ImageLightbox;
