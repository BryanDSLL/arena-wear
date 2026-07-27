import { Link } from 'react-router-dom';
import { ShoppingBag, Eye } from 'lucide-react';
import styles from './ProductCard.module.css';

export interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  category: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  'T-Shirt': 'Camiseta',
  'Hoodie': 'Moletom',
  'Pants': 'Calça',
  'Accessories': 'Acessórios',
};

export const ProductCard = ({ id, name, price, imageUrl, category }: ProductCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={imageUrl} alt={name} className={styles.image} loading="lazy" />
        
        <div className={styles.overlay}>
          <div className={styles.overlayTop}>
            <span className={styles.tag}>CAIMENTO OVERSIZED</span>
          </div>
          
          <div className={styles.overlayActions}>
            <Link to={`/product/${id}`} className={styles.actionButton} aria-label="Visualização Detalhada">
              <Eye size={18} />
            </Link>
            <button className={styles.actionButton} aria-label="Adicionar ao Carrinho">
              <ShoppingBag size={18} />
            </button>
          </div>
          
          <div className={styles.techAccent}>
            ||| | || ||| | |||
          </div>
        </div>
      </div>
      
      <div className={styles.details}>
        <div>
          <Link to={`/product/${id}`} className={styles.nameLink}>
            <h3 className={styles.name}>{name}</h3>
          </Link>
          <span className={styles.category}>{CATEGORY_LABELS[category] ?? category}</span>
        </div>
        <span className={styles.price}>{price}</span>
      </div>
    </div>
  );
};
