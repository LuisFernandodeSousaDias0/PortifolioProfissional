# Portfólio Profissional – Luis Fernando de Sousa Dias

![Status](https://img.shields.io/badge/status-concluído-3b82f6)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Deploy](https://img.shields.io/badge/deploy-Vercel-000?logo=vercel)

Website de portfólio profissional desenvolvido na disciplina **Desenvolvimento e Integração de Aplicações Web** do curso de Engenharia de Software da PUC Minas.

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [Instalação e Execução](#-instalação-e-execução)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 🔗 Links Úteis
- 🌐 **Site publicado:** https://luisfernandodias-portifolio.vercel.app/
- 💻 **Repositório:** https://github.com/LuisFernandodeSousaDias0/PortifolioProfissional

---

## 📝 Sobre o Projeto
Site para apresentar minha trajetória, habilidades, projetos e formas de contato de maneira moderna e acessível. O site é **bilíngue (português e inglês)** e **responsivo**.

### Escolhas de design
- **Paleta "papel e azul-tinta":** fundo cor de papel (`#F6F5F1`), cards brancos, texto quase preto (`#15171C`) e um único azul (`#2346C7`) reservado para ações e links, seguindo a regra 60-30-10.
- **Contraste acessível (WCAG AA):** texto principal 16,4:1, texto secundário 5,8:1 e azul 6,9:1 sobre o fundo (mínimo exigido: 4,5:1).
- **Tipografia única** (Geist), com hierarquia feita por tamanho e peso.
- **Animações discretas:** só um fade curto entre páginas e na entrada das seções, e todas são desligadas quando o sistema pede "reduzir movimento".

---

## ✨ Funcionalidades Principais
- **Menu de navegação** fixo (React Router) com a página atual sublinhada; no celular vira um menu recolhível.
- **Sobre Mim:** apresentação em PT/EN, card "No momento", formação, área de atuação, interesses, objetivo e tecnologias.
- **Troca de idioma PT/EN** em todo o site, com a escolha salva no navegador (`localStorage`).
- **Projetos:** linha do tempo dinâmica (ordenada por data, do mais antigo ao mais recente), com nome, descrição, o que foi feito, tecnologias, link do GitHub e galeria de imagens com ampliação.
- **Experiências:** instituição, cargo/atividade, período, descrição e tags.
- **Contato:** canais clicáveis (e-mail, GitHub, LinkedIn e WhatsApp quando configurados), botão de copiar e-mail e formulário com validação e **envio real de e-mail** via EmailJS.
- **Acessibilidade:** navegação por teclado com foco visível, link "pular para o conteúdo", textos alternativos nas imagens e mensagens de erro ligadas aos campos (`aria-describedby`).
- **Design responsivo** para desktop, tablet e celular.

---

## 🛠 Tecnologias Utilizadas

### Front-end
- [React 19](https://react.dev): biblioteca para construção da interface
- [Vite 8](https://vite.dev): ferramenta de build e servidor de desenvolvimento
- [React Router 7](https://reactrouter.com): navegação entre páginas
- [Motion](https://motion.dev) (antigo Framer Motion): transições entre páginas e animações de entrada
- [React Icons](https://react-icons.github.io/react-icons/): ícones (Font Awesome, Heroicons, Simple Icons)
- [EmailJS](https://www.emailjs.com): envio de e-mail direto do front-end
- CSS puro com variáveis CSS (sem framework de UI)
- Fonte: Geist (Google Fonts)

### Infraestrutura e DevOps
- [Vercel](https://vercel.com): hospedagem gratuita com deploy automático a cada push
- Git e GitHub: versionamento
- ESLint: padronização do código

### Dependências (`package.json`)
| Pacote | Tipo | Uso |
|---|---|---|
| `react`, `react-dom` | dependência | Interface |
| `react-router-dom` | dependência | Rotas/páginas |
| `react-icons` | dependência | Ícones |
| `@emailjs/browser` | dependência | Envio do formulário por e-mail |
| `motion` | dependência | Animações e transições |
| `vite`, `@vitejs/plugin-react` | dev | Build e servidor local |
| `eslint` e plugins | dev | Lint |

---

## 🏗 Arquitetura
Aplicação **SPA (Single Page Application)** só de front-end, sem back-end próprio: o envio de e-mail é feito pelo serviço EmailJS.

```
Navegador ──► React (Vercel) ──► EmailJS (API) ──► Caixa de e-mail
                 │
                 ├── MotionConfig → animações (respeitando "reduzir movimento")
                 ├── LanguageProvider (Context API) → idioma PT/EN global
                 ├── Layout (Header + página com transição + Footer)
                 └── Páginas: Sobre Mim | Projetos | Experiências | Contato
                         ▲
                 src/data/*.js (conteúdo separado da interface)
```

- **Conteúdo separado do código:** textos, projetos e experiências ficam em `src/data/`. Para adicionar um projeto, basta incluir um objeto em `projects.js`.
- **Idioma:** um `useState` dentro de um Context guarda `'pt'` ou `'en'`, e cada componente lê os textos de `translations.js`.
- **Timeline dinâmica:** os projetos são ordenados com `.sort()` pela data e renderizados com `.map()`.
- **Animações sem falhas na rolagem:** o componente `Reveal` confere a posição a cada rolagem e mostra o conteúdo mesmo se a pessoa rolar muito rápido; a página só volta ao topo depois que a transição termina.

---

## ⚙️ Instalação e Execução

### Pré-requisitos
- [Node.js](https://nodejs.org) 18 ou superior
- npm
- Git

### Variáveis de Ambiente
Crie um arquivo `.env` na raiz (use o `.env.example` como base):

```env
VITE_EMAILJS_SERVICE_ID=seu_service_id
VITE_EMAILJS_TEMPLATE_ID=seu_template_id
VITE_EMAILJS_PUBLIC_KEY=sua_public_key
```

> O template do EmailJS deve usar as variáveis `{{from_name}}`, `{{from_email}}`, `{{message}}` e, no campo *Reply To*, `{{reply_to}}`.

### Instalação de Dependências
```bash
git clone https://github.com/LuisFernandodeSousaDias0/PortifolioProfissional.git
cd PortifolioProfissional
npm install
```

### Como Executar a Aplicação
```bash
npm run dev       # servidor de desenvolvimento em http://localhost:5173
npm run build     # gera a versão de produção na pasta dist/
npm run preview   # testa a versão de produção localmente
npm run lint      # verifica o código com ESLint
```

---

## 🚀 Deploy
O site está hospedado na **Vercel**:
1. Importar o repositório do GitHub em [vercel.com/new](https://vercel.com/new) (preset **Vite** detectado automaticamente).
2. Adicionar as 3 variáveis `VITE_EMAILJS_*` em *Settings → Environment Variables*.
3. Deploy. A cada `git push` na branch `main`, a Vercel publica a nova versão.

O arquivo `vercel.json` redireciona todas as rotas para `index.html`, para que as páginas (`/projetos`, `/contato`...) funcionem ao recarregar.

---

## 📁 Estrutura de Pastas
```
.
├── public/
│   ├── favicon.svg
│   └── projects/                # prints e diagramas dos projetos
├── src/
│   ├── components/
│   │   ├── Header.jsx/.css      # menu de navegação + seletor PT/EN
│   │   ├── Footer.jsx/.css
│   │   ├── Layout.jsx           # estrutura + transição entre páginas
│   │   ├── Lightbox.jsx/.css    # imagem ampliada
│   │   ├── Reveal.jsx           # animação ao entrar na tela
│   │   └── SocialLinks.jsx/.css
│   ├── context/
│   │   ├── LanguageContext.js   # contexto + hook useLanguage()
│   │   └── LanguageProvider.jsx
│   ├── data/                    # conteúdo do site
│   │   ├── profile.js           # nome e contatos
│   │   ├── channels.js          # canais de contato
│   │   ├── translations.js      # textos PT/EN
│   │   ├── projects.js          # projetos da timeline
│   │   ├── experiences.js
│   │   └── localize.js
│   ├── pages/
│   │   ├── About.jsx/.css
│   │   ├── Projects.jsx/.css
│   │   ├── Experiences.jsx/.css
│   │   └── Contact.jsx/.css
│   ├── App.jsx                  # rotas
│   ├── main.jsx                 # ponto de entrada
│   └── index.css                # tema global (cores, tipografia, botões)
├── .env.example
├── vercel.json
├── index.html
├── package.json
└── vite.config.js
```

---

## 🎬 Demonstração
![Página inicial](public/projects/portfolio.png)

| Página | Descrição |
|---|---|
| Sobre Mim | Apresentação bilíngue, formação, interesses e tecnologias |
| Projetos | Linha do tempo com galeria de imagens |
| Experiências | Lista de experiências acadêmicas |
| Contato | Formulário com validação e envio por e-mail |

---

## 📖 Documentações utilizadas
- [React](https://react.dev), [Vite](https://vite.dev), [React Router](https://reactrouter.com)
- [Motion](https://motion.dev/docs/react)
- [EmailJS – Browser SDK](https://www.emailjs.com/docs/sdk/installation/)
- [Vercel – Vite](https://vercel.com/docs/frameworks/vite)

---

## 👤 Autor
**Luis Fernando de Sousa Dias**, estudante de Engenharia de Software na PUC Minas
- GitHub: [@LuisFernandodeSousaDias0](https://github.com/LuisFernandodeSousaDias0)
- E-mail: luisfernandodesousadias811@gmail.com

---

## 📄 Licença
Projeto acadêmico desenvolvido para fins de estudo.
