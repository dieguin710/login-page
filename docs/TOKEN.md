# Design Tokens

Este documento define os **design tokens** do projeto — os valores visuais reutilizáveis que garantem consistência de interface entre design e código.

## Convenção de Nomenclatura
<!-- Defina o padrão de nomes usado no projeto (ex: CSS Variables, Tailwind, JSON). -->
- **Formato:** `--<categoria>-<grupo>-<variante>` (ex: `--color-brand-primary`)
- **Temas suportados:** <!-- Ex: Light, Dark -->

## Cores

### Marca (Brand)
| Token | Valor | Uso |
| --- | --- | --- |
| `--color-brand-primary` | `#000000` | Ações principais e destaques |
| `--color-brand-secondary` | `#000000` | Elementos de apoio |

### Neutras (Neutral)
| Token | Valor | Uso |
| --- | --- | --- |
| `--color-bg-default` | `#FFFFFF` | Fundo principal |
| `--color-bg-surface` | `#F5F5F5` | Cards e superfícies elevadas |
| `--color-text-primary` | `#111111` | Textos principais |
| `--color-text-secondary` | `#555555` | Textos auxiliares |
| `--color-border-default` | `#E0E0E0` | Bordas e divisores |

### Semânticas (Feedback)
| Token | Valor | Uso |
| --- | --- | --- |
| `--color-status-success` | `#16A34A` | Sucesso / confirmação |
| `--color-status-warning` | `#D97706` | Atenção / alerta |
| `--color-status-error` | `#DC2626` | Erro / ação destrutiva |
| `--color-status-info` | `#2563EB` | Informação |

## Tipografia

| Token | Valor | Uso |
| --- | --- | --- |
| `--font-family-sans` | `Inter, system-ui, sans-serif` | Fonte padrão de interface |
| `--font-family-mono` | `monospace` | Blocos de código e dados técnicos |
| `--font-size-xs` | `0.75rem` | Rótulos e legendas |
| `--font-size-sm` | `0.875rem` | Textos secundários |
| `--font-size-md` | `1rem` | Corpo de texto padrão |
| `--font-size-lg` | `1.25rem` | Subtítulos |
| `--font-size-xl` | `1.5rem` | Títulos de seção |
| `--font-size-2xl` | `2rem` | Títulos principais |

## Espaçamento

| Token | Valor | Uso |
| --- | --- | --- |
| `--space-1` | `0.25rem` (`4px`) | Micro espaçamentos |
| `--space-2` | `0.5rem` (`8px`) | Espaçamento interno compacto |
| `--space-4` | `1rem` (`16px`) | Espaçamento padrão |
| `--space-6` | `1.5rem` (`24px`) | Separação entre grupos |
| `--space-8` | `2rem` (`32px`) | Seções |

## Bordas e Sombras

| Token | Valor | Uso |
| --- | --- | --- |
| `--radius-sm` | `4px` | Inputs e badges |
| `--radius-md` | `8px` | Botões e cards |
| `--radius-lg` | `12px` | Modais e painéis |
| `--radius-full` | `9999px` | Avatares e pílulas |
| `--shadow-sm` | `0 1px 2px rgba(0, 0, 0, 0.05)` | Elevação sutil |
| `--shadow-md` | `0 4px 6px rgba(0, 0, 0, 0.1)` | Dropdowns e cards |

## Breakpoints

| Token | Valor | Alvo |
| --- | --- | --- |
| `--breakpoint-sm` | `640px` | Mobile grande |
| `--breakpoint-md` | `768px` | Tablet |
| `--breakpoint-lg` | `1024px` | Desktop |
| `--breakpoint-xl` | `1280px` | Telas largas |
