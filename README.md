# Cubos Movies

Desafio Cubos filmes para a vaga de full stack.

[Ver instruções completas do desafio](https://git.cubos.io/cubos/desafios-tecnicos/desafio-fullstack/-/blob/main/README.md?ref_type=heads&plain=0)

## Tecnologias

### Frontend
- **Next.js 15** - Framework React com SSR/SSG para performance otimizada
- **TypeScript** - Tipagem estática para maior confiabilidade do código
- **Tailwind CSS** - Framework CSS utilitário para desenvolvimento rápido e responsivo
- **Radix UI** - Componentes acessíveis e customizáveis
- **NextAuth.js** - Autenticação segura com sessões JWT
- **React Hook Form + Zod** - Validação de formulários robusta

### Backend
- **Next.js API Routes** - API integrada ao frontend
- **Prisma** - ORM moderno com type-safety para PostgreSQL
- **PostgreSQL** - Banco de dados requerido
- **AWS S3** - Armazenamento de imagens em cloud
- **Resend** - Serviço de email para notificações
- **bcryptjs** - Hash seguro de senhas

## Pré-requisitos

- Node.js 18+
- Docker e Docker Compose
- Conta AWS (para S3)
- Conta Resend (para emails)

## Instalação

1. Clone o repositório
```bash
git clone https://github.com/mtswr/cubos-movies.git
cd movie-app
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente
```bash
cp env.example .env.local
```

Edite o arquivo `.env.local` com suas credenciais:

**Obrigatórias:**
- `DATABASE_URL` - URL do PostgreSQL (já configurada para Docker)
- `NEXTAUTH_SECRET` - Chave secreta (gere com `openssl rand -base64 32`)
- `NEXTAUTH_URL` - URL da aplicação (http://localhost:3000)
- `AWS_REGION` - Região AWS (ex: us-east-1)
- `AWS_ACCESS_KEY_ID` - Chave de acesso AWS
- `AWS_SECRET_ACCESS_KEY` - Chave secreta AWS
- `S3_BUCKET` - Nome do bucket S3
- `NEXT_PUBLIC_S3_BASE_URL` - URL base do S3
- `RESEND_API_KEY` - Chave da API Resend (para emails)
- `CRON_SECRET` - Chave para proteção do cron (gere com `openssl rand -base64 32`)

4. Inicie o banco de dados com Docker
```bash
npm run db:up
```

5. Execute as migrações do banco
```bash
npm run db:push
```

6. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

**Nota:** Se não configurar AWS S3 e Resend, algumas funcionalidades (upload de imagens e emails) não funcionarão, mas a aplicação rodará normalmente.

