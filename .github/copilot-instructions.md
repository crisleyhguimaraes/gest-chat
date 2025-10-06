<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# ChatNex Landing Page - Copilot Instructions

## Contexto do Projeto

Este é um projeto de landing page para uma plataforma de chatbot com inteligência artificial chamada ChatNex. O projeto utiliza HTML5, CSS3 moderno e JavaScript vanilla, baseado no design original da ChatNex com tema azul/roxo.

## Padrões de Código

### CSS

-   Utilize CSS Variables (Custom Properties) definidas no `:root`
-   Prefira Flexbox e CSS Grid para layouts
-   Use classes BEM-like para nomenclatura
-   Mantenha responsividade mobile-first
-   Utilize as variáveis de cor, espaçamento e tipografia já definidas

### JavaScript

-   Use ES6+ features
-   Prefira const/let sobre var
-   Utilize arrow functions quando apropriado
-   Implemente debounce/throttle para eventos de scroll
-   Use Intersection Observer para animações

### HTML

-   Mantenha estrutura semântica
-   Use atributos ARIA quando necessário
-   Inclua meta tags apropriadas
-   Utilize classes consistentes com o padrão CSS

## Convenções de Nomenclatura

### Classes CSS

-   `.section` para seções principais
-   `.section__element` para elementos da seção
-   `.element--modifier` para variações
-   `.btn` para botões com modificadores como `.btn--primary`

### IDs

-   Use kebab-case: `nav-menu`, `nav-toggle`
-   IDs apenas para JavaScript hooks e navegação

## Cores e Design System

-   Primary: `var(--primary-color)` (#6366F1)
-   Secondary: `var(--secondary-color)` (#F59E0B)
-   Gradientes: `var(--gradient-primary)`
-   Textos: `var(--text-primary)`, `var(--text-secondary)`
-   Backgrounds: `var(--bg-primary)`, `var(--bg-secondary)`

## Responsividade

-   Mobile: < 768px
-   Tablet: 768px - 1024px
-   Desktop: > 1024px

## Performance

-   Use transform e opacity para animações
-   Implemente lazy loading para imagens
-   Minimize reflows e repaints
-   Use requestAnimationFrame para animações complexas

## Acessibilidade

-   Mantenha contraste adequado
-   Inclua alt texts
-   Suporte navegação por teclado
-   Use ARIA labels quando necessário
