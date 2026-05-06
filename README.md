# API de Contatos

API REST para gerenciamento de contatos, desenvolvida com Node.js, Express e MySQL.

Como um extra, também desenvolvi uma interface web simples (HTML, CSS e JavaScript puro) para facilitar os testes das rotas sem precisar usar ferramentas como Insomnia ou Postman. Basta acessar `http://localhost:3000` no navegador após subir o servidor.

## Pré-requisitos

- [Node.js] v18 ou superior
- [MySQL] 8.0 ou superior

## Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Script para criar o banco de dados

Execute o script no seu cliente MySQL ou importe o `database/migration.sql`:

```sql
CREATE DATABASE IF NOT EXISTS portdata_contatos;

USE portdata_contatos;

CREATE TABLE IF NOT EXISTS contatos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```



### 3. Configurar variáveis de ambiente

Edite o `.env` com suas credenciais:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=portdata_contatos
PORT=3000
```

### 4. Iniciar o servidor

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`.

---

## Rotas da API

### POST /contatos
Cria um novo contato.

**Body:**
```json
{
  "nome": "João Silva",
  "telefone": "11999999999"
}
```

**Resposta (201):**
```json
{
  "id": 1,
  "nome": "João Silva",
  "telefone": "11999999999",
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z"
}
```

---

### GET /contatos
Lista todos os contatos.

**Resposta (200):**
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "telefone": "11999999999",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### PATCH /contatos/:id
Atualiza um contato existente. Os campos `nome` e `telefone` são opcionais individualmente, mas ao menos um deve ser informado.

**Body:**
```json
{
  "nome": "João Santos",
  "telefone": "11988888888"
}
```

**Resposta (200):**
```json
{
  "id": 1,
  "nome": "João Santos",
  "telefone": "11988888888",
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:01.000Z"
}
```

---

### DELETE /contatos/:id
Remove um contato existente.

**Resposta:** `204 No Content`

---

## Validações

| Campo   | Regra |
|---------|-------|
| `nome`  | Mínimo de duas palavras, cada uma com pelo menos 3 letras. |

| `telefone` | Obrigatório na criação. |

---

## Estrutura do projeto

```
.
├── database/
│   └── migration.sql       # Script de criação do banco
├── src/
│   ├── config/
│   │   └── database.js     # Conexão com o MySQL
│   ├── controllers/
│   │   └── contatosController.js
│   ├── routes/
│   │   └── contatos.js
│   ├── validators/
│   │   └── contatoValidator.js
│   ├── app.js
│   └── server.js
├── public/
│   └── index.html          # Interface web extra para testes
├── .gitignore
└── package.json
```
