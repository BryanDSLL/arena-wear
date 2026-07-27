import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { PRODUCTS, Product } from '@/data/mockProducts';
import { ProductCarousel } from '@/components/ProductCarousel';
import { useCart } from '@/context/CartContext';
import styles from './ProductDetails.module.css';

export const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    const found = PRODUCTS.find((p) => p.id === id);
    if (found) {
      setProduct(found);
      setSelectedSize(found.sizes[0]);
      setSelectedColor(found.colors[0]);
      setAdded(false);
    }
  }, [id]);

  if (!product) {
    return (
      <main className={styles.main}>
        <div className={styles.notFound}>
          <h2>PRODUTO NÃO ENCONTRADO</h2>
          <Link to="/collection" className={styles.backButton}>VOLTAR PARA A COLEÇÃO</Link>
        </div>
      </main>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: 1,
      selectedSize,
      selectedColor,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link to="/" className={styles.breadcrumbLink}>Início</Link>
        <span className={styles.breadcrumbSeparator}>/</span>
        <Link to="/collection" className={styles.breadcrumbLink}>Coleção</Link>
        <span className={styles.breadcrumbSeparator}>/</span>
        <span className={styles.breadcrumbCurrent}>{product.name}</span>
      </nav>

      <section className={styles.content}>
        <div className={styles.imageGallery}>
          <div className={styles.imageWrapper}>
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className={styles.image}
              loading="eager"
            />
            <div className={styles.tag}>Oversized</div>
          </div>
        </div>

        <div className={styles.info}>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.price}>{product.price}</p>
          
          <div className={styles.description}>
            <p>
              Design minimalista e modelagem boxy/oversized autêntica. 
              Peça desenvolvida para o caos urbano com tecidos encorpados 
              e toque premium. Assuma o controle.
            </p>
          </div>

          <div className={styles.optionSection}>
            <h3 className={styles.optionTitle}>COR: <span>{selectedColor}</span></h3>
            <div className={styles.colorGrid}>
              {product.colors.map((color) => (
                <button
                  key={color}
                  className={`${styles.colorBtn} ${selectedColor === color ? styles.colorBtnActive : ''}`}
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Selecionar cor ${color}`}
                >
                  <span className={styles.colorDot} style={{ 
                    backgroundColor: color === 'Black' ? '#0d0d0d' : color === 'Off-White' ? '#f5f5f5' : '#888888' 
                  }} />
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.optionSection}>
            <div className={styles.sizeHeader}>
              <h3 className={styles.optionTitle}>TAMANHO</h3>
              <button className={styles.guideBtn}>GUIA DE MEDIDAS</button>
            </div>
            <div className={styles.sizeGrid}>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button 
            className={`${styles.addToCartBtn} ${added ? styles.addToCartBtnAdded : ''}`}
            onClick={handleAddToCart}
          >
            {added ? 'ADICIONADO AO CARRINHO' : 'ADICIONAR AO CARRINHO'}
          </button>
          
          <div className={styles.shippingInfo}>
            <span>Frete grátis para compras acima de R$ 400</span>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className={styles.relatedSection}>
          <div className={styles.relatedHeader}>
            <h2 className={styles.relatedTitle}>VOCÊ TAMBÉM PODE GOSTAR</h2>
          </div>
          <ProductCarousel products={relatedProducts} showIndicators={false} />
        </section>
      )}
    </main>
  );
};

