import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CarouselArrows({ label, step }) {
  return (
    <div className="carousel-arrows">
      <button type="button" className="carousel-arrow" aria-label={`Previous ${label}`} onClick={() => step(-1)}>
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button type="button" className="carousel-arrow" aria-label={`Next ${label}`} onClick={() => step(1)}>
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
