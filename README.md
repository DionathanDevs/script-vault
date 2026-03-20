# ScriptVault

Um projeto full-stack para armazenar, buscar e gerenciar scripts úteis, links e notas (READMEs).
Criado com uma interface moderna inspirada em terminais e documentação de código (tema Dracula Dark).

## Funcionalidades
- ⚡ **Scripts:** Salve blocos de código com destaque de sintaxe e botão de cópia com um clique.
- 🔗 **Links:** Salve URLs úteis organizadas como variáveis de terminal.
- 📄 **READMEs:** Onde você pode salvar anotações maiores ou guias.
- 🔍 **Busca e Filtros:** Busque instantaneamente pelo título, filtre pelo tipo ou ordene como preferir.

## Tecnologias
- **Frontend:** React 18, Vite, CSS puro (Dracula Theme)
- **Backend:** Node.js (ESM), Express, Arquitetura Singleton baseada em nodebestpractices
- **Banco de Dados:** SQLite3 persistido via `Knex.js` com pool de conexões e migrations
- **Docker:** Multi-stage builds e docker-compose

---

## Como Rodar o Projeto

Existem duas formas principais de executar o projeto na sua máquina:

### Opção 1: Usando Docker (Recomendado)

A maneira mais rápida e fácil, garantindo que o banco de dados e as dependências estejam isoladas.

1. Instale o Docker e o docker-compose no seu sistema cruzando
2. Na raiz do projeto, execute:
   ```bash
   docker compose up --build
   ```
3. Acesse a aplicação no seu navegador:
   - Frontend: [http://localhost:8080](http://localhost:8080)
   - Backend API: [http://localhost:3001/api/items](http://localhost:3001/api/items)

*(Para parar o projeto, pressione `Ctrl+C` e rode `docker compose down`)*

### Opção 2: Rodando Manualmente com Node.js

Se você quiser desenvolver separadamente, você pode rodar ambos manualmente. Requer **Node.js 20+**.

#### 1. Backend (Node.js)
```bash
cd backend

# Instale as dependências
npm install

# Inicie o servidor (as tabelas do SQLite serão criadas automaticamente)
npm run start
```

O servidor backend estará rodando em `http://localhost:3001`.

#### 2. Frontend (React + Vite)
Abra outro terminal:
```bash
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento Vite
npm run dev
```

O frontend estará disponível em `http://localhost:5173` e já está configurado (via proxy no `vite.config.js`) para falar com o backend na porta 3001.

---

## Estrutura do Backend e API

O backend utiliza o padrão de **Singleton** para o Banco de Dados, Repositório e Service Layer, garantindo gerenciamento eficiente dos pools de conexão e controle da regra de negócio centralizado.

### Endpoints da API REST
A URL base é `http://localhost:3001/api`

| Método | Rota | Descrição |
|--------|------|-------------|
| `GET` | `/items` | Lista e busca itens. Aceita querystrings finais: `?type=script&search=docker&sort=az` |
| `GET` | `/items/:id` | Retorna um único item pelo ID |
| `POST` | `/items` | Cria um item. Corpo (JSON): `{ type, title, content, language, tags }` |
| `PUT` | `/items/:id` | Atualiza um item pelo ID. |
| `DELETE` | `/items/:id` | Deleta um item permanentemente. |
