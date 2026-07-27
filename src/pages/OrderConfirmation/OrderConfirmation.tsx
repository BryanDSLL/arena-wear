import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import styles from './OrderConfirmation.module.css';

export const OrderConfirmation = () => {
  const navigate = useNavigate();
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    setOrderNumber(`#ORD-${randomNum}`);
    
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <CheckCircle2 size={64} className={styles.icon} />
        <h1 className={styles.title}>PEDIDO CONFIRMADO</h1>
        
        <p className={styles.message}>
          Obrigado pela sua compra! Seu pedido foi recebido e está sendo processado.
        </p>
        
        <div className={styles.orderNumber}>
          <span className={styles.orderLabel}>NÚMERO DO PEDIDO:</span>
          <span className={styles.orderValue}>{orderNumber}</span>
        </div>
        
        <p className={styles.emailNotice}>
          Um e-mail de confirmação foi enviado com os detalhes do seu pedido.
        </p>
        
        <button onClick={() => navigate('/collection')} className={styles.returnButton}>
          VOLTAR PARA A COLEÇÃO
        </button>
      </div>
    </main>
  );
};
