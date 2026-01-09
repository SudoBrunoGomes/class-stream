# ClassStream 📚

ClassStream é uma plataforma web para gerenciar e visualizar aulas em vídeo. A aplicação permite que instrutores e administradores adicionem, editem e organizem conteúdo educacional de forma simples e intuitiva.

## 📸 Screenshots

### Página Inicial
![Página Inicial](./screenshots/home.png)
*Hero section com cursos em destaque e busca integrada*

### Biblioteca de Conteúdo
![Biblioteca](./screenshots/library.png)
*Catálogo completo com filtros por categoria*

### Painel de Controle Administrativo
![Dashboard](./screenshots/dashboard.png)
*Dashboard com estatísticas em tempo real e gerenciamento de vídeos*

## 🎯 Funcionalidades

### Navegação e Visualização
- **🏠 Página Inicial**: Hero section com cursos em destaque e busca integrada
- **� Biblioteca de Conteúdo**: Catálogo completo com todos os vídeos disponíveis
- **ℹ️ Página Sobre**: Informações detalhadas sobre a plataforma, funcionalidades e tecnologias
- **�📹 Catálogo de Vídeos**: Visualize uma coleção de aulas com miniaturas, título, instrutor e duração
- **🔍 Busca Avançada**: Procure vídeos por título, instrutor ou categoria
- **📂 Filtros por Categoria**: Organize e filtre vídeos por categorias (Programação, Design, Marketing, Fotografia, Produtividade, Idiomas)
- **▶️ Reprodutor de Vídeos**: Assista aos vídeos diretamente na plataforma através do YouTube

### Administração
- **🔐 Sistema de Autenticação**: Login seguro para administradores (admin@admin / admin)
- **📊 Dashboard Administrativo**: Painel de controle completo com:
  - Estatísticas em tempo real (total de vídeos, categorias ativas, tempo total calculado)
  - Tabela de gerenciamento de vídeos
  - Ações rápidas (visualizar, editar, deletar)
- **➕ Adicionar Vídeos**: Insira novos vídeos com informações completas
- **✏️ Editar Vídeos**: Modifique informações de vídeos existentes
- **🗑️ Deletar Vídeos**: Remova vídeos do catálogo
- **🔧 Persistência de Sessão**: Login mantido via localStorage

### Interface
- **🎨 Design Premium**: Interface responsiva com tema dark moderno
- **🎯 Navegação Funcional**: Menu interativo com destaque da página ativa
- **� Responsividade Completa**: Adaptável a todos os tamanhos de tela
- **✨ Animações Suaves**: Transições e efeitos visuais modernos

## 🛠️ Tecnologias Utilizadas

- **React 19** - Biblioteca JavaScript para interface de usuário
- **Vite 7** - Bundler rápido e moderno
- **Tailwind CSS 3** - Framework de CSS utilitário
- **Lucide React** - Biblioteca de ícones
- **ESLint** - Linter para manter a qualidade do código

## 📋 Requisitos

- **Node.js** (versão 14 ou superior)
- **npm** ou **yarn** como gerenciador de pacotes

## 🚀 Como Executar o Projeto

### 1. Clonar o Repositório

```bash
git clone <url-do-repositorio>
cd classstream
```

### 2. Instalar as Dependências

```bash
npm install
```

Ou, se usar yarn:

```bash
yarn install
```

### 3. Executar em Modo de Desenvolvimento

```bash
npm run dev
```

Ou com yarn:

```bash
yarn dev
```

A aplicação será aberta automaticamente em seu navegador em `http://localhost:5173/`

### 4. Construir para Produção

```bash
npm run build
```

Ou com yarn:

```bash
yarn build
```

Os arquivos otimizados serão gerados na pasta `dist/`

### 5. Visualizar a Build de Produção (Opcional)

```bash
npm run preview
```

Ou com yarn:

```bash
yarn preview
```

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento com Hot Module Replacement (HMR)
- `npm run build` - Compila o projeto para produção
- `npm run lint` - Executa o linter para verificar a qualidade do código
- `npm run preview` - Visualiza a versão de produção localmente

## 💻 Estrutura do Projeto

```
classstream/
├── public/              # Arquivos estáticos
├── src/
│   ├── App.jsx         # Componente principal da aplicação
│   ├── App.css         # Estilos do componente principal
│   ├── index.css       # Estilos globais
│   ├── main.jsx        # Ponto de entrada da aplicação
│   └── assets/         # Imagens e recursos
├── index.html          # Arquivo HTML principal
├── vite.config.js      # Configuração do Vite
├── tailwind.config.js  # Configuração do Tailwind CSS
├── postcss.config.js   # Configuração do PostCSS
├── eslint.config.js    # Configuração do ESLint
└── package.json        # Dependências e scripts do projeto
```

## 🎬 Como Usar a Aplicação

### Navegação Pública
1. **Página Inicial**: Acesse para ver os cursos em destaque
2. **Biblioteca**: Clique em "Cursos" no menu para explorar todo o catálogo
3. **Filtrar por Categoria**: Use os botões de categoria (Programação, Design, etc.) para filtrar conteúdos
4. **Buscar Vídeos**: Digite na barra de busca para encontrar vídeos específicos
5. **Reproduzir Vídeo**: Clique em qualquer vídeo para abrir o player e assistir
6. **Sobre**: Conheça mais sobre a plataforma na página "Sobre"

### Acesso Administrativo
1. **Login**: Clique em "Entrar" no cabeçalho
   - **Email**: admin@admin
   - **Senha**: admin
2. **Dashboard**: Após o login, acesse o "Dashboard" no menu
3. **Visualizar Estatísticas**: Veja total de vídeos, categorias e tempo total calculado
4. **Adicionar Vídeo**: Clique em "Novo Vídeo" e preencha o formulário
5. **Editar Vídeo**: Use o ícone de edição na tabela de gerenciamento
6. **Deletar Vídeo**: Use o ícone de lixeira para remover vídeos
7. **Visualizar**: Use o ícone de play para pré-visualizar vídeos
8. **Logout**: Clique em "Sair" para encerrar a sessão

## 🔐 Credenciais de Acesso Admin

- **Email**: `admin@admin`
- **Senha**: `admin`

## 🔐 Observações Importantes

- Os vídeos são armazenados em estado da aplicação (useState). Para persistência permanente, será necessário integrar com um banco de dados
- O ID do YouTube é obrigatório para que o vídeo apareça no reprodutor
- As miniaturas devem ser URLs válidas (HTTP/HTTPS)


## 📄 Licença

Este projeto está sob licença aberta. Sinta-se à vontade para usar e modificar conforme necessário.

---


