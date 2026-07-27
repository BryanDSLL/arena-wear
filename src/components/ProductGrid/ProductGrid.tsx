import { ProductCard } from '@/components/ProductCard';
import { Product } from '@/data/mockProducts';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  products: Product[];
}

export const ProductGrid = ({ products }: ProductGridProps) => {
  return (
    <div className={styles.container}>
      {products.length === 0 ? (
        <div className={styles.emptyState}>
          <p>Nenhum produto encontrado para os filtros selecionados.</p>
        </div>
      ) : (
        <>
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                imageUrl={product.imageUrl}
                name={product.name}
                price={product.price}
                category={product.category}
              />
            ))}
          </div>
          <div className={styles.loadMoreContainer}>
            <button className={styles.loadMoreBtn}>
              Carregar Mais
            </button>
          </div>
        </>
      )}
    </div>
  );
};
