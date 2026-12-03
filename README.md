# 🐾 AmigoFiel — Portal de Adoção Responsável e Bem-Estar Animal

Projeto Final desenvolvido para a disciplina **Desenvolvimento de Interfaces (2/2026)** do **CEUB – Educação Superior**, ministrada pelo **Prof. Dr. Felipe Batista da Silva**.

- **Aluno:** Pedro Amaral Santana Terzella
- **RA:** 22602612

---

## 1. Visão Geral do Projeto

O **AmigoFiel** é uma aplicação web responsiva e acessível voltada à conexão entre abrigos de proteção animal em Brasília/DF e famílias interessadas em adoção responsável, lar temporário ou voluntariado.

A interface foi projetada aplicando princípios de **UI/UX**, **Psicologia das Cores**, **Heurísticas de Usabilidade de Jakob Nielsen** e conformidade rigorosa com as diretrizes de acessibilidade **WCAG 2.1 (Níveis AA e AAA)**.

---

## 2. Estrutura de Pastas e Arquivos

```text
amigofiel-adocao/
├── index.html          # Página inicial com acessibilidade, carrossel, busca por abas, cartões e contato
├── login.html          # Página dedicada de autenticação para adotantes e voluntários
├── css/
│   └── styles.css      # Design system com variáveis CSS, Modo Claro/Escuro e responsividade
├── js/
│   └── app.js          # Lógica de acessibilidade, carrossel, filtragem em tempo real e validação
├── assets/             # Ilustrações vetoriais SVG leves e acessíveis
└── prints/             # Capturas de tela das interfaces (Claro, Escuro, Catálogo e Login)
```

---

## 3. Passo a Passo da Construção do Site

1. **Planejamento de UX e Arquitetura da Informação:**
   - Definição das jornadas principais do usuário: conhecer campanhas (carrossel), filtrar animais compatíveis com sua rotina (abas + barra de pesquisa), entender as etapas da adoção (cartões explicativos), enviar interesse (formulário de contato) e acompanhar processos (página de login).
2. **Definição de Paleta de Cores e Verificação WCAG:**
   - Seleção de tons de **Verde Esmeralda** (vida, saúde, esperança), **Azul Ardósia** (confiança, estabilidade) e **Âmbar** (acolhimento, energia), calibrando a luminância relativa para atingir taxas de contraste superiores a `4.5:1` (AA) e `7.0:1` (AAA) tanto no Modo Claro quanto no Modo Escuro.
3. **Marcação HTML5 Semântica e WAI-ARIA:**
   - Uso de landmarks semânticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), link de salto (*skip link*) para navegação por teclado, atributos `role="tablist"`, `aria-selected`, `aria-expanded`, `aria-live="polite"` e rótulos `<label>` explícitos em todos os campos.
4. **Estilização Responsiva em CSS3 (Custom Properties):**
   - Criação de tokens CSS (`:root` e `[data-theme="dark"]`), layout fluido com **CSS Grid** e **Flexbox**, escalonamento dinâmico de tipografia (`--escala-fonte`) e respeito à preferência do sistema operacional `prefers-reduced-motion`.
5. **Interatividade e Persistência em JavaScript (`app.js`):**
   - Persistência de preferências de acessibilidade (tema claro/escuro, tamanho de fonte `A-`/`A`/`A+`, espaçamento entre linhas e pausa de animações) via `localStorage`.
   - Carrossel acessível com pausa automática ao receber foco de teclado ou cursor do mouse.
   - Filtragem combinada por abas de categoria e busca textual normalizada (sem diferenciação de acentos).
   - Validação acessível nos formulários de Contato e Login com mensagens em `role="alert"` e redirecionamento automático de foco para o primeiro campo inválido.

---

## 4. Tabela de Contraste Verificada (WCAG 2.1)

| Modo | Elemento | Cor do Texto | Cor de Fundo | Razão de Contraste | Nível WCAG |
|------|----------|--------------|--------------|--------------------|------------|
| Claro | Texto Principal / Card | `#0F172A` | `#FFFFFF` | **17.85 : 1** | AAA |
| Claro | Texto Secundário / Card | `#334155` | `#FFFFFF` | **10.35 : 1** | AAA |
| Claro | Botão Primário | `#FFFFFF` | `#065F46` | **7.68 : 1** | AAA |
| Claro | Selo de Destaque | `#78350F` | `#FEF3C7` | **8.15 : 1** | AAA |
| Claro | Etiqueta de Porte | `#065F46` | `#D1FAE5` | **6.78 : 1** | AA |
| Escuro | Texto Principal / Fundo | `#F8FAFC` | `#0B1120` | **18.00 : 1** | AAA |
| Escuro | Texto Principal / Card | `#F8FAFC` | `#1E293B` | **13.98 : 1** | AAA |
| Escuro | Texto Secundário / Card | `#CBD5E1` | `#1E293B` | **9.85 : 1** | AAA |
| Escuro | Botão Primário | `#06281E` | `#34D399` | **8.21 : 1** | AAA |

---

## 5. Como Executar Localmente e Publicar no GitHub

### Executar no Computador
Basta abrir o arquivo `index.html` em qualquer navegador moderno (Microsoft Edge, Google Chrome, Firefox) ou utilizar a extensão **Live Server** no VS Code.

### Comandos para Versionar e Subir no GitHub
No terminal dentro da pasta do projeto:

```powershell
git init
git add .
git commit -m "feat: estrutura inicial e barra de acessibilidade WCAG"
git branch -M main
git remote add origin https://github.com/pedroterzella/amigofiel-adocao.git
git push -u origin main
```

Para ativar o link público gratuito pelo **GitHub Pages**:
1. Acesse o repositório no GitHub → aba **Settings** → menu lateral **Pages**.
2. Em **Branch**, selecione `main` e a pasta `/ (root)` e clique em **Save**.
3. Seu site ficará disponível em `https://pedroterzella.github.io/amigofiel-adocao/`.
