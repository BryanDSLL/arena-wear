# Arquitetura de Código & Convenções de Componentes

Este documento define os padrões estruturais para o desenvolvimento de componentes.

---

## 🏗️ Estrutura de Componentes

```text
src/components/{NomeComponente}/
├── {NomeComponente}.tsx
├── {NomeComponente}.module.css
└── index.ts
```

---

## 📌 Padrão de Arquivo de Componente

```tsx
import styles from './Button.module.css';

export interface ButtonProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
}

export default function Button({ children, size = 'md', onClick }: ButtonProps) {
  const sizeClass = styles[size];
  return (
    <button className={`${styles.button} ${sizeClass}`} onClick={onClick}>
      {children}
    </button>
  );
}
```

```css
.button {
  @apply font-semibold rounded-[var(--radius-default)] transition-all duration-200 flex items-center justify-center gap-2;
  background-color: var(--color-primary);
  color: var(--text-primary);
}

.sm {
  @apply text-xs px-3 py-1.5;
}

.md {
  @apply text-sm px-4 py-2.5;
  height: var(--input-h);
}

.lg {
  @apply text-base px-5 py-3;
}

.xl {
  @apply text-lg px-6 py-4;
}
```

---

## 💰 Aritmética Monetária

Todo cálculo financeiro DEVE utilizar o módulo `@/utils/money.ts`:

```ts
import { M } from '@/utils/money';

const total = M.sum(itemPrice, shippingCost);
const formatted = M.format(total);
```
