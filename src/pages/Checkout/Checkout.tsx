import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import styles from './Checkout.module.css';

export const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shippingCost = cartTotal > 400 ? 0 : 25.9;
  const finalTotal = cartTotal + shippingCost;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      clearCart();
      setIsSubmitting(false);
      navigate('/order-confirmation');
    }, 1500);
  };

  if (cartItems.length === 0) {
    return (
      <main className={styles.emptyMain}>
        <div className={styles.emptyContainer}>
          <h2 className={styles.emptyTitle}>SEU CARRINHO ESTÁ VAZIO</h2>
          <button onClick={() => navigate('/collection')} className={styles.backButton}>
            VOLTAR PARA A COLEÇÃO
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>CHECKOUT</h1>
      </div>

      <div className={styles.content}>
        <form onSubmit={handleSubmit} className={styles.formSection}>
          <section className={styles.formGroup}>
            <h2 className={styles.sectionTitle}>1. ENDEREÇO DE ENTREGA</h2>
            <div className={styles.inputGrid}>
              <div className={styles.inputField}>
                <label htmlFor="cep">CEP</label>
                <input type="text" id="cep" required placeholder="00000-000" />
              </div>
              <div className={styles.inputField}>
                <label htmlFor="street">Rua</label>
                <input type="text" id="street" required />
              </div>
              <div className={styles.inputRow}>
                <div className={styles.inputField}>
                  <label htmlFor="number">Número</label>
                  <input type="text" id="number" required />
                </div>
                <div className={styles.inputField}>
                  <label htmlFor="complement">Complemento</label>
                  <input type="text" id="complement" />
                </div>
              </div>
            </div>
          </section>

          <section className={styles.formGroup}>
            <h2 className={styles.sectionTitle}>2. PAGAMENTO</h2>
            <div className={styles.inputGrid}>
              <div className={styles.inputField}>
                <label htmlFor="cardName">Nome no Cartão</label>
                <input type="text" id="cardName" required />
              </div>
              <div className={styles.inputField}>
                <label htmlFor="cardNumber">Número do Cartão</label>
                <input type="text" id="cardNumber" required placeholder="0000 0000 0000 0000" />
              </div>
              <div className={styles.inputRow}>
                <div className={styles.inputField}>
                  <label htmlFor="expiry">Validade</label>
                  <input type="text" id="expiry" required placeholder="MM/AA" />
                </div>
                <div className={styles.inputField}>
                  <label htmlFor="cvv">CVV</label>
                  <input type="text" id="cvv" required placeholder="123" />
                </div>
              </div>
            </div>
          </section>

          <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
            {isSubmitting ? 'PROCESSANDO...' : 'FINALIZAR PEDIDO'}
          </button>
        </form>

        <aside className={styles.summarySection}>
          <h2 className={styles.sectionTitle}>RESUMO DO PEDIDO</h2>
          <div className={styles.summaryItems}>
            {cartItems.map(item => (
              <div key={item.cartItemId} className={styles.summaryItem}>
                <img src={item.imageUrl} alt={item.name} className={styles.summaryImage} loading="lazy" />
                <div className={styles.summaryDetails}>
                  <span className={styles.summaryName}>{item.name}</span>
                  <span className={styles.summaryOptions}>{item.selectedColor} | {item.selectedSize} | Qtd: {item.quantity}</span>
                </div>
                <span className={styles.summaryPrice}>{item.price}</span>
              </div>
            ))}
          </div>

          <div className={styles.totals}>
            <div className={styles.totalRow}>
              <span>Subtotal</span>
              <span>R$ {cartTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Frete</span>
              <span>{shippingCost === 0 ? 'GRÁTIS' : `R$ ${shippingCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}</span>
            </div>
            <div className={styles.finalTotalRow}>
              <span>Total</span>
              <span>R$ {finalTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
