import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const { openCart, cartItems, isCartOpen } = useCart();
  
  const itemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logoContainer} aria-label="Início">
          <img
            src="/img/logo1.svg"
            alt="CTRL"
            className={styles.logo}
          />
        </Link>

        <div className={styles.links}>
          <Link to="/" className={styles.link}>Novidades</Link>
          <Link to="/collection" className={styles.link}>Coleção</Link>
        </div>

        <div className={styles.actions}>
          <button className={styles.iconButton} aria-label="Buscar">
            <Search size={20} />
          </button>
          <button className={styles.iconButton} aria-label="Minha Conta">
            <User size={20} />
          </button>
          <button 
            className={styles.iconButton} 
            onClick={openCart} 
            aria-label="Carrinho"
            aria-expanded={isCartOpen}
            aria-controls="cart-drawer"
          >
            <div className={styles.cartIconWrapper}>
              <ShoppingCart size={20} />
              {itemsCount > 0 && (
                <span className={styles.cartBadge}>{itemsCount}</span>
              )}
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};
