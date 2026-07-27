# Projeto Frontend — Referência Completa & Guia de Inicialização Rápida (App-Better-Start)

Documento consolidado com todas as regras, convenções, tecnologias, padronização de arquitetura e integração de **Agentic Skills** (incluindo o agente **007** para auditoria e segurança). Use este arquivo como guia mestre para iniciar novos projetos ou orientar agentes de IA com máxima velocidade e qualidade.

---

## 1. Visão Geral & Stack Obrigatória

| Camada | Tecnologia |
|--------|-----------|
| **Frontend (SPA)** | React 19 + Vite + TypeScript (Strict) |
| **Estilização** | Tailwind CSS v4 + **CSS Modules com diretiva `@apply`** |
| **Roteamento** | React Router DOM 7+ |
| **Ícones** | **Lucide React** (`lucide-react`) |
| **Utilitários** | `clsx` + `tailwind-merge` + Módulo `M` (`@/utils/money.ts`) |
| **Agentes & Skills** | Co-localizados em [.agents/skills/](file:///.agents/skills) |

---

## 2. Hooks & Gatilhos Automáticos de Skills (`.agents/skills/`)

No Antigravity IDE, as skills em `.agents/skills/` são disparadas automaticamente com base em **Hooks de Eventos do Fluxo de Trabalho** definidos nas regras de steering (`.agents/AGENTS.md`):

### 🚨 Hook 1: Pré-Conclusão & Segurança (Gatilho: Agente `007`)
- **Evento:** Antes de declarar um componente, tela ou fluxo como concluído.
- **Ação:** Executar a auditoria do **Agente 007** ([.agents/skills/007](file:///.agents/skills/007)) para garantir sanitização, prevenção XSS/CSRF e ausência de vazamento de segredos.

### 🧹 Hook 2: Refatoração & Clean Code (Gatilho: `clean-code` & `code-reviewer`)
- **Evento:** Ao criar novos arquivos ou refatorar código existente.
- **Ação:** Garantir ausência de comentários no código e imposição de TypeScript estrito.

### ♿ Hook 3: UI & Acessibilidade (Gatilho: `ui-a11y` & `wcag-audit-patterns`)
- **Evento:** Ao implementar componentes de interface (botões, formulários, modais, cards).
- **Ação:** Validar acessibilidade WCAG 2.2 AA (`aria-label`, navegação via teclado, `htmlFor`).

### ⚡ Hook 4: Engenharia de Performance (Gatilho: `performance-engineer`)
- **Evento:** Ao criar grids de produtos, tabelas ou gerenciar estado global.
- **Ação:** Prevenção de re-renders e otimização de renderização no React 19.

---

## 3. Path Alias

- SEMPRE usar `@/` para imports de `components/`, `services/`, `utils/`, `assets/`, `pages/`, `types/`, `context/`, `data/`
- NUNCA usar `../../..`
- Imports relativos (`./`, `../`) SOMENTE para arquivos na mesma feature/rota
- NUNCA incluir extensão de arquivo nos imports (`.tsx`, `.ts`)

```ts
// ✅ Correto
import Toast from '@/components/Toast';
import ProductGrid from './sections/ProductGrid';

// ❌ Proibido
import Toast from '@/components/Toast.tsx';
import ProductGrid from '../../../components/ProductGrid';
```

---

## 4. Regras Mandatórias de Estilização (CSS Modules + `@apply`)

1. **PROIBIDO TAILWIND INLINE:** Nunca insira classes utilitárias do Tailwind diretamente na propriedade `className` dos arquivos JSX/TSX. O HTML deve ser mantido limpo.
2. **CSS MODULES:** Todo componente deve obrigatoriamente ter seu próprio arquivo de estilo no formato `[NomeComponente].module.css` co-localizado.
3. **DIRETIVA `@apply`:** Dentro dos arquivos CSS Modules, a estilização deve ser feita exclusivamente agrupando classes do Tailwind através da diretiva `@apply`.
4. **ESTILOS GLOBAIS:** `src/index.css` contendo as chamadas base do Tailwind e o bloco `@layer base` com `@apply` para definir a estilização padrão de tags HTML (`body`, `h1`, `a`, `inputs`).
5. **IMPORTAÇÃO:** Importe os estilos no componente como `import styles from './[Nome].module.css'` e aplique usando `className={styles.nomeDaClasse}`.
6. **DESIGN TOKENS:** Todas as cores devem usar Variáveis CSS no `:root` (`var(--color-primary)`, `var(--bg-app)`, `var(--text-primary)`, etc.).
7. **ZERO COMENTÁRIOS:** NENHUM comentário no código (exceto delimitadores de seção se estritamente necessário).

---

## 5. Organização de Código & Componentização

- Um componente por arquivo (`.tsx` para componentes, `.ts` para lógica pura)
- PascalCase para nomes de componentes e arquivos
- Props desestruturadas com interface tipada exportada
- `export default` no final do arquivo
- Handlers com prefixo `handle`
- Componentes < 150 linhas — decompor se ultrapassar
- NUNCA extrair JSX em constantes locais — criar componente real ou manter inline
- ZERO comentários no código

### Estrutura de Pastas

```text
src/
├── assets/          # Ícones, ilustrações e mídia
├── components/      # Componentes UI reutilizáveis
│   └── {Nome}/
│       ├── {Nome}.tsx
│       ├── {Nome}.module.css
│       └── index.ts
├── context/         # Estados globais (Carrinho, Autenticação, Tema)
├── data/            # Mocks e dados estáticos
├── pages/           # Telas (Uma subpasta para cada rota, ex: pages/Home/Home.tsx)
├── services/        # Comunicação com APIs externas
├── styles/          # index.css global e definições de tema
├── types/           # Interfaces e tipos TypeScript globais
└── utils/           # Utilitários (money.ts, masks.ts, constants.ts)
```

---

## 6. Elementos Nativos Proibidos

- NUNCA `<input>` direto — usar componente de input do projeto
- NUNCA `<select>` nativo — usar componente ComboBox do projeto
- NUNCA `window.alert()` / `window.confirm()` — usar Toast e Modal de confirmação do projeto
- NUNCA `<input type="date">` — usar componente DatePicker do projeto

---

## 7. Prop `size` (UI e Selectors)

Todo componente de input, botão ou seletor DEVE implementar a prop `size` com as variantes:

- `sm`: compacto, para uso em tabelas e áreas densas
- `md`: padrão (default), usa `var(--input-h)` como referência de altura
- `lg`: confortável, para formulários com mais espaço
- `xl`: grande, para áreas de destaque ou touch-friendly

---

## 8. Design Tokens — Identidade Visual

### 8.1 Cores (CSS Custom Properties no `:root`)

TODAS as cores DEVEM usar variáveis CSS. PROIBIDO hexadecimais diretos ou classes Tailwind de cor hardcoded no JSX.

- `--color-primary`: Botões primários, destaques, links
- `--bg-app`: Fundo principal da aplicação
- `--bg-card`: Superfície de cards e modais
- `--bg-input`: Fundo de inputs e cabeçalhos de tabelas
- `--color-border`: Bordas de containers
- `--text-primary`: Texto principal
- `--text-secondary`: Rótulos e subtextos
- `--color-success` / `--color-warning` / `--color-error` / `--color-info`: Status

---

## 9. Aritmética Monetária

Todo cálculo financeiro DEVE usar o módulo centralizado `@/utils/money.ts`:

| Função | Descrição |
|--------|-----------|
| `M.round(v)` | Arredonda para 2 casas (comercial) |
| `M.sum(...values)` | Soma com arredondamento |
| `M.sub(a, b)` | Subtração com arredondamento |
| `M.mul(a, b)` | Multiplicação com arredondamento |
| `M.div(a, b)` | Divisão com arredondamento |
| `M.percent(value, pct)` | Percentual de um valor |
| `M.format(value)` | Formatação para Real (R$) |

---

## 10. Proibições Globais

| Proibição | Alternativa |
|-----------|-------------|
| Comentários no código | Código autoexplicativo |
| `any` no TypeScript | Interfaces tipadas |
| Hexadecimais / classes Tailwind de cor no JSX | Variáveis CSS |
| Aritmética monetária nativa | Módulo `M` (`@/utils/money.ts`) |
| Tailwind inline no `className` | CSS Modules com `@apply` |
| Elementos nativos (`<input>`, `<select>`, `alert()`) | Componentes padronizados do projeto |
| `../../..` em imports | Path alias `@/` |
| Subir código sem validação de segurança | Auditoria com Agente `007` |
