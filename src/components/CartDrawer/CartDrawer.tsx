import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import styles from './CartDrawer.module.css';

export const CartDrawer = () => {
  const { isCartOpen, closeCart, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <>
      <div className={styles.backdrop} onClick={closeCart} aria-hidden="true" />
      <div id="cart-drawer" className={styles.drawer} role="dialog" aria-modal="true" aria-label="Carrinho de Compras">
        <div className={styles.header}>
          <h2 className={styles.title}>SEU CARRINHO</h2>
          <button onClick={closeCart} className={styles.closeButton} aria-label="Fechar carrinho">
            <X size={24} />
          </button>
        </div>

        <div className={styles.content}>
          {cartItems.length === 0 ? (
            <div className={styles.emptyState}>
              <ShoppingBag size={48} className={styles.emptyIcon} />
              <p>SEU CARRINHO ESTÁ VAZIO</p>
              <button onClick={closeCart} className={styles.continueButton}>
                CONTINUAR COMPRANDO
              </button>
            </div>
          ) : (
            <div className={styles.itemList}>
              {cartItems.map((item) => (
                <div key={item.cartItemId} className={styles.cartItem}>
                  <img src={item.imageUrl} alt={item.name} className={styles.itemImage} loading="lazy" />
                  <div className={styles.itemDetails}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <p className={styles.itemOptions}>
                      {item.selectedColor} | {item.selectedSize}
                    </p>
                    <p className={styles.itemPrice}>{item.price}</p>
                    
                    <div className={styles.itemActions}>
                      <div className={styles.quantityControl}>
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className={styles.quantityBtn}
                          aria-label="Diminuir quantidade"
                        >
                          <Minus size={14} />
                        </button>
                        <span className={styles.quantity}>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className={styles.quantityBtn}
                          aria-label="Aumentar quantidade"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.cartItemId)}
                        className={styles.removeBtn}
                      >
                        REMOVER
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.summaryRow}>
              <span>SUBTOTAL</span>
              <span>
                R$ {cartTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <p className={styles.shippingNotice}>Frete e impostos calculados no checkout.</p>
            <button onClick={handleCheckout} className={styles.checkoutBtn}>
              FINALIZAR COMPRA
            </button>
          </div>
        )}
      </div>
    </>
  );
};
