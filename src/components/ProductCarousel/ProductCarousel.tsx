import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { ProductCard } from '../ProductCard';
import styles from './ProductCarousel.module.css';

export interface ProductCarouselProps {
  title?: string;
  subtitle?: string;
  showIndicators?: boolean;
  products: {
    id: string;
    name: string;
    price: string;
    imageUrl: string;
    category: string;
  }[];
}

export const ProductCarousel = ({ title, subtitle, showIndicators, products }: ProductCarouselProps) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const checkScrollPosition = useCallback(() => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth, children } = carouselRef.current;
    
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);

    if (children.length > 0) {
      const itemWidth = children[0].clientWidth + 24;
      const newIndex = Math.round(scrollLeft / itemWidth);
      setActiveIndex(newIndex);
      
      const calculatedMaxIndex = Math.round((scrollWidth - clientWidth) / itemWidth);
      setMaxIndex(Math.max(0, calculatedMaxIndex));
    }
  }, []);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    
    const timer = setTimeout(() => {
      checkScrollPosition();
    }, 100);

    el.addEventListener('scroll', checkScrollPosition, { passive: true });
    window.addEventListener('resize', checkScrollPosition);
    
    return () => {
      clearTimeout(timer);
      el.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', checkScrollPosition);
    };
  }, [checkScrollPosition]);

  const scroll = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    
    const children = carouselRef.current.children;
    if (children.length === 0) return;
    const itemWidth = children[0].clientWidth + 24; 
    const offset = direction === 'left' ? -itemWidth : itemWidth;

    const scrollProxy = { x: carouselRef.current.scrollLeft };
    
    gsap.to(scrollProxy, {
      x: scrollProxy.x + offset,
      duration: 0.8,
      ease: 'power3.out',
      onUpdate: () => {
        if (carouselRef.current) {
          carouselRef.current.scrollLeft = scrollProxy.x;
        }
      }
    });
  };

  return (
    <section className={styles.container}>
      {(title || subtitle) && (
        <div className={styles.header}>
          <div>
            {title && <h2 className={styles.title}>{title}</h2>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        </div>
      )}

      <div className={styles.carouselWrapper}>
        <button
          onClick={() => scroll('left')}
          className={`${styles.controlButton} ${styles.controlLeft}`}
          aria-label="Rolar para a esquerda"
          disabled={!canScrollLeft}
        >
          <ChevronLeft size={28} />
        </button>

        <div className={styles.carouselContainer}>
          <div ref={carouselRef} className={styles.carousel}>
            {products.map((product) => (
              <div key={product.id} className={styles.carouselItem}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => scroll('right')}
          className={`${styles.controlButton} ${styles.controlRight}`}
          aria-label="Rolar para a direita"
          disabled={!canScrollRight}
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {showIndicators && maxIndex > 0 && (
        <div className={styles.indicators}>
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              aria-label={`Ir para a página ${index + 1}`}
              onClick={() => {
                if (!carouselRef.current) return;
                const itemWidth = carouselRef.current.children[0].clientWidth + 24;
                const scrollProxy = { x: carouselRef.current.scrollLeft };
                
                const maxScroll = carouselRef.current.scrollWidth - carouselRef.current.clientWidth;
                const targetScroll = Math.min(index * itemWidth, maxScroll);

                gsap.to(scrollProxy, {
                  x: targetScroll,
                  duration: 0.8,
                  ease: 'power3.out',
                  onUpdate: () => {
                    if (carouselRef.current) {
                      carouselRef.current.scrollLeft = scrollProxy.x;
                    }
                  }
                });
              }}
              className={`${styles.indicator} ${index === activeIndex ? styles.indicatorActive : ''}`}
              aria-label={`Ir para posição ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};
