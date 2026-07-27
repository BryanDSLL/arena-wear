# Diretrizes Globais do Projeto (Steerings) — Referência Completa Frontend

Este documento consolida a especificação técnica mestre para a aplicação e-commerce de moda no repositório **Portfolio-ArenaWear**.

---

## 1. Visão Geral & Stack Obrigatória

| Camada | Tecnologia |
|--------|-----------|
| **Frontend (SPA)** | React 19 + Vite + TypeScript (Strict) |
| **Roteamento** | React Router DOM 7+ |
| **Estilização** | Tailwind CSS v4 + **CSS Modules com diretiva `@apply`** |
| **Ícones** | **Lucide React** (`lucide-react`) |
| **Utilitários** | `clsx` + `tailwind-merge` + Módulo `M` (`@/utils/money.ts`) |
| **Segurança & Auditoria** | **Agente 007** ([.agents/skills/007](file:///.agents/skills/007)) para hardening, OWASP e threat modeling |
| **Skills do Projeto** | Co-localizadas em [.agents/skills/](file:///.agents/skills) |

---

## 2. Hooks & Gatilhos Automáticos de Skills

O Antigravity monitora continuamente o contexto do projeto e executa autonomamente os **Hooks** abaixo associados às skills em `.agents/skills/`:

### 🚨 Hook 1: Pré-Conclusão & Segurança (Gatilho: Agente `007`)
- **Quando Disparar:** Antes de declarar qualquer componente, página ou funcionalidade como concluída ou pronta.
- **Ação:** Executar a verificação do Agente **007** ([.agents/skills/007](file:///.agents/skills/007)) para garantir sanitização, prevenção de XSS, ausência de vazamento de segredos e conformidade OWASP.

### 🧹 Hook 2: Refatoração & Clean Code (Gatilho: `clean-code` & `code-reviewer`)
- **Quando Disparar:** Durante e após a criação de novos arquivos ou refatoração de código.
- **Ação:** Verificar se o código não possui comentários, se a tipagem TypeScript está estrita (sem `any`) e se a modularização está abaixo de 150 linhas.

### ♿ Hook 3: UI & Acessibilidade (Gatilho: `ui-a11y` & `wcag-audit-patterns`)
- **Quando Disparar:** Sempre que criar ou modificar um componente visual, modal, botão ou formulário.
- **Ação:** Garantir rótulos acessíveis (`aria-label`, `htmlFor`), suporte a teclado e padronização WCAG 2.2 AA.

### ⚡ Hook 4: Engenharia de Performance (Gatilho: `performance-engineer`)
- **Quando Disparar:** Ao criar listagens de produtos, grids dinâmicos ou manipuladores de estado global.
- **Ação:** Avaliar estabilidade de renderização e prevenir re-renders no React 19.

---

## 3. Path Alias

- SEMPRE usar `@/` para imports de `components/`, `services/`, `utils/`, `assets/`, `pages/`, `types/`, `context/`, `data/`
- NUNCA usar `../../..`
- Imports relativos (`./`, `../`) SOMENTE para arquivos na mesma feature/rota
- NUNCA incluir extensão de arquivo nos imports (`.tsx`, `.ts`)

---

## 4. Regras Mandatórias de Estilização (Exceção CSS Modules + `@apply`)

1. **PROIBIDO TAILWIND INLINE:** Nunca insira classes utilitárias do Tailwind diretamente na propriedade `className` dos arquivos JSX/TSX. O HTML deve ser mantido limpo.
2. **CSS MODULES:** Todo componente deve obrigatoriamente ter seu próprio arquivo de estilo no formato `[NomeComponente].module.css` co-localizado.
3. **DIRETIVA `@apply`:** Dentro dos arquivos CSS Modules, a estilização deve ser feita exclusivamente agrupando classes do Tailwind através da diretiva `@apply`.
4. **ESTILOS GLOBAIS:** `src/index.css` contendo as chamadas base do Tailwind e o bloco `@layer base` com `@apply` para definir a estilização padrão de tags HTML (`body`, `h1`, `a`, `inputs`).
5. **IMPORTAÇÃO:** Importe os estilos no componente como `import styles from './[Nome].module.css'` e aplique usando `className={styles.nomeDaClasse}`.
6. **DESIGN TOKENS:** Todas as cores devem usar Variáveis CSS no `:root` (`var(--color-primary)`, `var(--bg-app)`, `var(--text-primary)`, etc.).
7. **ZERO COMENTÁRIOS:** NENHUM comentário no código (exceto delimitadores de seção se estritamente necessário).

---

## 5. Estrutura de Componentização e Páginas

```text
src/
├── components/
│   ├── {NomeComponente}/
│   │   ├── {NomeComponente}.tsx
│   │   ├── {NomeComponente}.module.css
│   │   └── index.ts
├── pages/
│   ├── {NomeRota}/
│   │   ├── {NomeRota}.tsx
│   │   ├── {NomeRota}.module.css
│   │   └── index.ts
```

- Componentes < 150 linhas — decompor se ultrapassar.
- Props com interface exportada.
- Componentes puramente visuais, sem lógica de negócio acoplada.
- Prop `size` (`sm`, `md`, `lg`, `xl`) em botões, inputs e selectors.

---

## 6. Proibições Globais

- Comentários no código.
- `any` no TypeScript.
- Hexadecimais diretos ou classes Tailwind de cor hardcoded no JSX.
- Elementos nativos diretos (`<input>`, `<select>`, `alert()`).
- Extensão em imports (`.tsx`, `.ts`).
