# Arquitetura do Projeto

## Visão Arquitetural
- **Estilo / Padrão:** Aplicação Web Estática Client-Side com separação clássica de camadas no frontend (Estrutura / Apresentação / Comportamento) orientada a Design Tokens.
- **Descrição de alto nível:** A aplicação é executada integralmente no navegador sem etapa de compilação ou dependências externas. O `index.html` define a estrutura semântica e os atributos de acessibilidade (ARIA), o `style.css` implementa o layout responsivo mobile-first utilizando as variáveis especificadas em `docs/TOKEN.md`, e o `script.js` encapsula a lógica de validação, manipulação do DOM e persistência local em `localStorage`.

## Componentes Principais

| Componente | Localização | Responsabilidade |
| --- | --- | --- |
| Documento e Estrutura Semântica | `src/index.html` | Define o layout da tela de login (`.auth-layout`, `.auth-card`, `.auth-hero`, `.auth-form-panel`), o formulário `#login-form`, os rótulos e os marcadores de acessibilidade (`role="status"`, `role="alert"`, `aria-describedby`). |
| Sistema Visual e Responsividade | `src/style.css` | Declara os tokens em `:root` (cores, tipografia, espaçamentos, raios e sombras), aplica o reset base e adapta o grid de 1 para 2 colunas nos breakpoints `640px`, `768px` e `1024px`. |
| Controlador de Interação e Validação | `src/script.js` | Executa via IIFE após o carregamento (`defer`), valida e-mail (`EMAIL_REGEX`) e senha (`MIN_PASSWORD_LENGTH = 6`), controla estados de erro/status, alterna visibilidade da senha e persiste o e-mail em `localStorage`. |
| Especificação de Design Tokens | `docs/TOKEN.md` | Fonte de verdade documental para nomenclatura e valores de tokens consumidos em `src/style.css`. |

## Fluxo de Dados

```text
[Usuário]
   │
   ├─► Carrega página ──► [script.js: restoreRememberedEmail()] ──► Lê `auth_remembered_email` no localStorage
   │
   ├─► Preenche / Sai do campo (blur/input) ──► [validateEmail() / validatePassword()] ──► Atualiza `aria-invalid` e `#email-error` / `#password-error`
   │
   ├─► Clica "Mostrar/Ocultar" ou "Esqueci minha senha" ──► Atualiza tipo do input ou exibe `#form-status`
   │
   └─► Submete `#login-form`
          │
          ├── Inválido ──► Exibe banner de erro e move foco para o primeiro campo inválido
          └── Válido   ──► [persistRememberedEmail()] ──► Atualiza localStorage
                              └──► Simulação local (400ms) ──► Exibe sucesso em `#form-status`
```

## Integrações e Dependências Externas
- **Dependências de runtime/build:** Nenhuma. Todo o código roda nativamente no navegador.
- **APIs externas:** Nenhuma integrada no momento. O envio do formulário realiza uma simulação local via `window.setTimeout` preparada para ser substituída por uma chamada HTTP (ex.: `fetch`) quando houver backend.
- **Armazenamento no cliente:** API Web `localStorage` sob a chave `auth_remembered_email` (apenas o e-mail é armazenado; senhas nunca são persistidas).

## Decisões Arquiteturais (ADRs)

### ADR-001: Adoção de HTML, CSS e JavaScript Vanilla sem etapa de build
- **Status:** Aceito
- **Contexto:** O projeto está em fase inicial, focado na entrega rápida de uma tela de login leve e fácil de manter ou evoluir.
- **Decisão:** Construir a interface diretamente com HTML5, CSS3 e JavaScript puro carregado com `defer` e encapsulado em IIFE.
- **Consequências:** Zero configuração de ferramentas, abertura imediata via navegador e baixo acoplamento. Caso a aplicação cresça para múltiplas telas e rotas, será possível migrar ou adicionar um bundler sem descartar a semântica e os estilos base.

### ADR-002: Design Tokens via CSS Custom Properties alinhados a `docs/TOKEN.md`
- **Status:** Aceito
- **Contexto:** Os padrões visuais do projeto foram documentados em `docs/TOKEN.md` antes da implementação da interface.
- **Decisão:** Mapear os tokens diretamente no seletor `:root` em `src/style.css` com os mesmos nomes de variáveis (`--color-*`, `--font-*`, `--space-*`, `--radius-*`, `--shadow-*`).
- **Consequências:** Facilita manutenção visual, garante consistência entre documentação e código e simplifica a adição futura de temas (como Dark Mode).

### ADR-003: Autenticação simulada no cliente e persistência restrita ao e-mail
- **Status:** Aceito
- **Contexto:** Ainda não existe serviço de backend ou endpoint de autenticação disponível no repositório.
- **Decisão:** Validar formato e regras básicas no cliente, simular o tempo de resposta com `window.setTimeout` e restringir o `localStorage` exclusivamente ao campo de e-mail quando autorizado pelo usuário.
- **Consequências:** Permite testar toda a experiência de uso e acessibilidade desde já sem expor credenciais no armazenamento local; exige substituição do bloco de simulação em `src/script.js` quando a API real estiver disponível.
