import { useState, useMemo } from 'react';
import { FilterSidebar } from '@/components/FilterSidebar';
import { ProductGrid } from '@/components/ProductGrid';
import { PRODUCTS, Category, Color, Size } from '@/data/mockProducts';
import styles from './Collection.module.css';

export const Collection = () => {
  const [category, setCategory] = useState<Category | ''>('');
  const [color, setColor] = useState<Color | ''>('');
  const [size, setSize] = useState<Size | ''>('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchCategory = category === '' || product.category === category;
      const matchColor = color === '' || product.colors.includes(color);
      const matchSize = size === '' || product.sizes.includes(size);
      
      return matchCategory && matchColor && matchSize;
    });
  }, [category, color, size]);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>A Coleção</h1>
        <p className={styles.subtitle}>Explore todas as peças stealth.</p>
      </header>

      <div className={styles.content}>
        <FilterSidebar
          selectedCategory={category}
          selectedColor={color}
          selectedSize={size}
          onCategoryChange={setCategory}
          onColorChange={setColor}
          onSizeChange={setSize}
        />
        <ProductGrid products={filteredProducts} />
      </div>
    </main>
  );
};
