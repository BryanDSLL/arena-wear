import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Clock, RefreshCw, Truck, CreditCard, CheckCircle2 } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
    }
  };

  return (
    <footer className={styles.footer}>
      <section className={styles.newsletter}>
        <Mail size={28} className={styles.newsletterIcon} />
        <h2 className={styles.newsletterTitle}>
          Fique por dentro das novidades!
        </h2>
        <p className={styles.newsletterSubtitle}>
          Cadastre-se e receba dicas, promoções e lançamentos.
        </p>
        {isSubscribed ? (
          <div className={styles.newsletterSuccess} role="status" aria-live="polite">
            <CheckCircle2 size={24} className={styles.successIcon} />
            <span className={styles.successText}>
              E-mail cadastrado com sucesso! Em breve você receberá nossas novidades.
            </span>
          </div>
        ) : (
          <form className={styles.newsletterForm} onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite o seu e-mail..."
              className={styles.newsletterInput}
              aria-label="Seu e-mail para novidades"
            />
            <button type="submit" className={styles.newsletterBtn}>
              Cadastrar
            </button>
          </form>
        )}
      </section>

      <section className={styles.benefits}>
        <div className={styles.benefitItem}>
          <Clock size={24} className={styles.benefitIcon} />
          <div>
            <span className={styles.benefitTitle}>Atendimento</span>
            <span className={styles.benefitDesc}>Segunda à sexta das 9h às 17h</span>
          </div>
        </div>
        <div className={styles.benefitItem}>
          <RefreshCw size={24} className={styles.benefitIcon} />
          <div>
            <span className={styles.benefitTitle}>Trocas e Devoluções</span>
            <span className={styles.benefitDesc}>Primeira troca é grátis</span>
          </div>
        </div>
        <div className={styles.benefitItem}>
          <Truck size={24} className={styles.benefitIcon} />
          <div>
            <span className={styles.benefitTitle}>Frete</span>
            <span className={styles.benefitDesc}>Grátis acima de R$349</span>
          </div>
        </div>
        <div className={styles.benefitItem}>
          <CreditCard size={24} className={styles.benefitIcon} />
          <div>
            <span className={styles.benefitTitle}>Parcelamento</span>
            <span className={styles.benefitDesc}>Em até 10x no cartão</span>
          </div>
        </div>
      </section>

      <section className={styles.main}>
        <div className={styles.mainGrid}>
          <div className={styles.brandColumn}>
            <Link to="/" className={styles.logoLink} aria-label="Início">
              <img
                src="/img/logo1.svg"
                alt="CTRL"
                className={styles.footerLogo}
                loading="lazy"
              />
            </Link>
            <p className={styles.brandDescription}>
              Estilo e moda streetwear na veia. Uma manifestação de arte
              através de roupas. Inspiradas nas ruas, nas cidades e no
              ambiente urbano.
            </p>
            <div className={styles.contactInfo}>
              <a href="tel:+5547999999999" className={styles.contactItem}>
                <Phone size={16} />
                <span>(47) 99999-9999</span>
              </a>
              <a href="mailto:contato@ctrlwear.com.br" className={styles.contactItem}>
                <Mail size={16} />
                <span>contato@ctrlwear.com.br</span>
              </a>
            </div>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.columnTitle}>Institucional</h3>
            <nav className={styles.linksList}>
              <a href="#" className={styles.footerLink}>Quem Somos</a>
              <a href="#" className={styles.footerLink}>Compra Segura</a>
              <a href="#" className={styles.footerLink}>Como Comprar</a>
              <a href="#" className={styles.footerLink}>Política de Entrega</a>
              <a href="#" className={styles.footerLink}>Trocas e Devoluções</a>
              <a href="#" className={styles.footerLink}>Política de Privacidade</a>
            </nav>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.columnTitle}>Minha Conta</h3>
            <nav className={styles.linksList}>
              <a href="#" className={styles.footerLink}>Meus Pedidos</a>
              <a href="#" className={styles.footerLink}>Meus Dados</a>
              <a href="#" className={styles.footerLink}>Favoritos</a>
              <a href="#" className={styles.footerLink}>Cashback</a>
            </nav>
          </div>

          <div className={styles.paymentColumn}>
            <h3 className={styles.columnTitle}>Formas de Pagamento</h3>
            <div className={styles.paymentGrid}>
              <span className={styles.paymentBadge}>Visa</span>
              <span className={styles.paymentBadge}>Master</span>
              <span className={styles.paymentBadge}>Elo</span>
              <span className={styles.paymentBadge}>Pix</span>
              <span className={styles.paymentBadge}>Boleto</span>
              <span className={styles.paymentBadge}>Amex</span>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.bottom}>
        <p className={styles.copyright}>
          © 2025 CTRL Wear. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};
