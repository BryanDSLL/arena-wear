import { Category, Color, Size } from '@/data/mockProducts';
import styles from './FilterSidebar.module.css';

interface FilterSidebarProps {
  selectedCategory: Category | '';
  selectedColor: Color | '';
  selectedSize: Size | '';
  onCategoryChange: (c: Category | '') => void;
  onColorChange: (c: Color | '') => void;
  onSizeChange: (s: Size | '') => void;
}

const CATEGORY_LABELS: Record<Category, string> = {
  'T-Shirt': 'Camiseta',
  'Hoodie': 'Moletom',
  'Pants': 'Calça',
  'Accessories': 'Acessórios',
};

const COLOR_LABELS: Record<Color, string> = {
  'Black': 'Preto',
  'Off-White': 'Off-White',
  'Grey': 'Cinza',
};

const CATEGORIES: Category[] = ['T-Shirt', 'Hoodie', 'Pants', 'Accessories'];
const COLORS: Color[] = ['Black', 'Off-White', 'Grey'];
const SIZES: Size[] = ['P', 'M', 'G', 'GG', 'Oversized', 'One Size'];

export const FilterSidebar = ({
  selectedCategory,
  selectedColor,
  selectedSize,
  onCategoryChange,
  onColorChange,
  onSizeChange,
}: FilterSidebarProps) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.filterGroup}>
        <h3 className={styles.filterTitle}>Categoria</h3>
        <div className={styles.options}>
          <button 
            className={`${styles.optionBtn} ${selectedCategory === '' ? styles.active : ''}`}
            onClick={() => onCategoryChange('')}
            aria-pressed={selectedCategory === ''}
          >
            Todos
          </button>
          {CATEGORIES.map(c => (
            <button 
              key={c}
              className={`${styles.optionBtn} ${selectedCategory === c ? styles.active : ''}`}
              onClick={() => onCategoryChange(c)}
              aria-pressed={selectedCategory === c}
            >
              {CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h3 className={styles.filterTitle}>Cor</h3>
        <div className={styles.options}>
          <button 
            className={`${styles.optionBtn} ${selectedColor === '' ? styles.active : ''}`}
            onClick={() => onColorChange('')}
            aria-pressed={selectedColor === ''}
          >
            Todas
          </button>
          {COLORS.map(c => (
            <button 
              key={c}
              className={`${styles.optionBtn} ${selectedColor === c ? styles.active : ''}`}
              onClick={() => onColorChange(c)}
              aria-pressed={selectedColor === c}
            >
              {COLOR_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h3 className={styles.filterTitle}>Tamanho</h3>
        <div className={styles.options}>
          <button 
            className={`${styles.optionBtn} ${selectedSize === '' ? styles.active : ''}`}
            onClick={() => onSizeChange('')}
            aria-pressed={selectedSize === ''}
          >
            Todos
          </button>
          {SIZES.map(s => (
            <button 
              key={s}
              className={`${styles.optionBtn} ${selectedSize === s ? styles.active : ''}`}
              onClick={() => onSizeChange(s)}
              aria-pressed={selectedSize === s}
            >
              {s === 'One Size' ? 'Tamanho Único' : s}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
