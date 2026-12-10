# Contexto do Projeto

## Visão Geral
- **Nome do Projeto:** Plataforma (Módulo de Autenticação Web)
- **Objetivo:** Fornecer uma interface web leve, responsiva e acessível para autenticação de usuários, servindo como base inicial da aplicação frontend e seguindo os design tokens definidos para o projeto.
- **Público-alvo / Usuários:** Usuários finais da plataforma acessando a partir de dispositivos móveis, tablets e desktops.

## Escopo Atual

### Dentro do Escopo
- Página de login responsiva (`src/index.html` e `src/style.css`) adaptada para mobile, tablet e desktop.
- Aplicação dos design tokens documentados em `docs/TOKEN.md` via variáveis CSS (`:root`).
- Validação client-side de e-mail e senha (mínimo de 6 caracteres) com mensagens inline e foco automático no primeiro campo inválido.
- Alternância de visibilidade da senha (`Mostrar` / `Ocultar`), fluxo informativo para recuperação de senha e opção de lembrar o e-mail no navegador (`localStorage`).
- Feedback visual e acessível de estados de erro, informação e sucesso com simulação local de login.

### Fora do Escopo
- Integração real com backend, API de autenticação, banco de dados ou emissão de sessões/JWT.
- Fluxo completo de cadastro de novos usuários, redefinição real de senha por e-mail e autenticação multifator (MFA).
- Ferramentas de build, empacotamento (bundlers) ou frameworks SPA nesta fase inicial.

## Stack Tecnológica
- **Linguagem / Runtime:** HTML5, CSS3 e JavaScript Vanilla (ES6+, executado diretamente no navegador)
- **Framework / Bibliotecas:** Nenhum (zero dependências de terceiros)
- **Banco de Dados / Armazenamento:** `localStorage` do navegador apenas para persistência opcional do e-mail lembrado (`auth_remembered_email`)
- **Testes:** Verificação sintática via Node.js (`node --check src/script.js`) e inspeção manual no navegador
- **Infraestrutura / Deploy:** Arquivos estáticos servidos diretamente no navegador ou em servidor HTTP estático

## Estrutura de Pastas Atual
```text
diego/
├── README.md              # Índice inicial e orientações da documentação
├── docs/
│   ├── ARQUITETURE.md     # Arquitetura e decisões técnicas do projeto
│   ├── CONTEXT.md         # Contexto geral, escopo e stack da aplicação
│   ├── RULES.md           # Regras de desenvolvimento e convenções
│   └── TOKEN.md           # Design tokens (cores, tipografia, espaçamento, breakpoints)
└── src/
    ├── index.html         # Estrutura semântica da página de login
    ├── style.css          # Estilos responsivos e tokens visuais em CSS
    └── script.js          # Validação, interatividade e estado do formulário
```

## Referências e Links Úteis
- [Índice da Documentação](../README.md)
- [Arquitetura do Projeto](./ARQUITETURE.md)
- [Regras e Convenções](./RULES.md)
- [Design Tokens](./TOKEN.md)
