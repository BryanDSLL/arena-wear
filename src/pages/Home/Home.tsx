import { Hero } from '@/components/Hero';
import { ProductCarousel } from '@/components/ProductCarousel';
import { PRODUCTS } from '@/data/mockProducts';
import styles from './Home.module.css';

export const Home = () => {
  const newCollection = PRODUCTS.slice(0, 6);

  return (
    <main className={styles.main}>
      <Hero />
      <div id="new" className={styles.section}>
        <ProductCarousel 
          title="Novidades" 
          subtitle="Explore as últimas adições à nossa coleção stealth."
          products={newCollection} 
          showIndicators={true}
        />
      </div>
    </main>
  );
};
