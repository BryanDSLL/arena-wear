# Roadmap e Tasks — Ctrl Storefront

Este documento centraliza as tarefas de desenvolvimento da loja Ctrl, estruturadas em fases, para acompanharmos a evolução do projeto de forma persistente no repositório.

> **Nota:** As fases 1 a 4 focam na construção completa do Frontend utilizando dados fictícios (Mock Data). As fases 5 e 6 farão a integração do sistema para consumo de dados reais (Banco de Dados) e Pagamentos.

---

## 📍 Fase 1: Fundação & Landing Page (Concluído ✅)
- [x] Configuração base do React + Vite + Tailwind v4.
- [x] Configuração das diretrizes Steerings (`.agents/AGENTS.md`).
- [x] Criação do utilitário `clsxm`.
- [x] Configuração da navegação principal (`pages/Home` e React Router).
- [x] Layout Base: Navbar, Hero (Take Control).
- [x] Componentes de Produto (ProductCarousel e ProductCard com animações stealth/oversized).

## 📍 Fase 2: Navegação & Listagem (Concluído ✅)
- [x] Criar página de Catálogo / Coleção (`pages/Collection`).
- [x] Componente de Filtros (Sidebar com categorias, tamanhos, etc).
- [x] Componente de Paginação ou Infinite Scroll (Botão Load More).
- [x] Detalhes do Produto (`pages/ProductDetails`).

## 📍 Fase 3: Fluxo de Compra Simulada (Checkout) (Concluído ✅)
- [x] Criar Side-cart (Carrinho deslizante) ou Modal de Carrinho.
- [x] Integração de Contexto Global de Carrinho (`context/CartContext`).
- [x] Tela de Checkout simulado (`pages/Checkout`).
- [x] Confirmação de Pedido simulada (`pages/OrderConfirmation`).

## 📍 Fase 4: Ajustes Finos & Performance (Mock Data)
- [ ] Revisão de Acessibilidade (Auditoria WCAG 2.2).
- [ ] Lazy loading de rotas e imagens.
- [ ] Revisão de Segurança (Agente 007).

## 📍 Fase 5: Backend & Banco de Dados (Integração Real)
- [ ] Configuração do Banco de Dados (ex: Supabase, Firebase, Postgres, etc).
- [ ] Modelagem de tabelas/coleções: Produtos, Categorias, Estoque e Usuários.
- [ ] Substituição dos dados fictícios (`mockProducts`) por chamadas de API reais.
- [ ] Gerenciamento de autenticação (opcional/se aplicável).

## 📍 Fase 6: Implementação de Pagamento Real
- [ ] Integração com Gateway de Pagamento (ex: Stripe, MercadoPago, Pagar.me).
- [ ] Criação do backend/serveless functions para processar transações e Webhooks.
- [ ] Atualização do status de estoque pós-compra.
- [ ] Finalização do fluxo para geração do Order Confirmation real.
