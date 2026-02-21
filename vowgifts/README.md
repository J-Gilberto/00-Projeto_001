# VowGifts 💍

> Plataforma SaaS tudo-em-um para casamentos — lista de presentes híbrida, RSVP automatizado, Manual dos Padrinhos e gestão financeira.

---

## 👥 Fundadores

| Nome | Papel |
|------|-------|
| **João Gilberto** | Co-Fundador · Tech |
| **Gabriela Farias** | Co-Fundadora · Produto & Design |

---

## 🗺️ Visão Geral do Projeto

O VowGifts resolve um problema real: plataformas de casamento no Brasil cobram taxas absurdas e não integram todos os recursos em um único lugar. Nossa solução reúne:

- **Lista de Presentes Híbrida** — presentes físicos (reserva com bloqueio) + presentes virtuais (PIX e cartão)
- **RSVP Automatizado** — confirmação via WhatsApp e e-mail
- **Manual dos Padrinhos Digital** — traje, horários e regras para cada padrinho/madrinha
- **Site do Casal** — 5 templates (Clássico, Rústico, Praia, Moderno, Floral) com domínio próprio
- **Dashboard Financeiro** — saldo em tempo real, histórico de transações e saque via PIX

---

## 🧱 Stack Tecnológica

| Camada | Tecnologia | Por quê |
|--------|-----------|---------|
| **Frontend** | Next.js 14 + TypeScript | SSR/SSG para SEO |
| **Estilização** | Tailwind CSS + shadcn/ui | Design system consistente |
| **Backend** | NestJS + TypeScript | Modular, familiar para devs backend |
| **ORM** | Prisma | Schema limpo, tipos automáticos |
| **Banco de Dados** | PostgreSQL 16 | ACID — essencial para transações financeiras |
| **Cache / Filas** | Redis + BullMQ | Jobs em background (RSVP, e-mails) |
| **Storage** | Cloudflare R2 | Compatível com S3, barato |
| **Pagamentos** | Stripe + Pagar.me | Internacional + PIX/cartões BR |
| **E-mail** | Resend | Transacional simples |
| **WhatsApp** | WhatsApp Business API | RSVP automatizado |
| **Monorepo** | Turborepo | Build cache, workspaces |
| **Dev Local** | Docker Compose | PostgreSQL + Redis em um comando |

---

## 📁 Estrutura do Monorepo

```
vowgifts/
├── apps/
│   ├── api/          ← Backend NestJS
│   └── web/          ← Frontend Next.js (Fase 4)
├── packages/
│   ├── database/     ← Schema Prisma + cliente compartilhado
│   ├── types/        ← Interfaces TypeScript compartilhadas
│   └── config/       ← tsconfig base
├── docker-compose.yml
├── turbo.json
├── package.json
└── .env.example
```

---

## 🗄️ Banco de Dados — Modelos Prisma

```
User ──────────► Wedding ──► GiftItem ──► GiftReservation
                     │
                     ├──────► Guest ──► RsvpResponse
                     │
                     ├──────► Groomsman
                     │
                     ├──────► Transaction
                     │
                     └──────► Payout
```

> 💡 **Todos os valores financeiros são armazenados em centavos (inteiros)** para evitar erros de ponto flutuante.

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- [Node.js 20+](https://nodejs.org)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### Passo a Passo

**1. Clonar e instalar dependências**
```bash
git clone <repo-url>
cd vowgifts
npm install --legacy-peer-deps
```

**2. Configurar variáveis de ambiente**
```bash
# Copie o exemplo e edite com seus valores
cp .env.example apps/api/.env
```

**3. Subir PostgreSQL e Redis**
```bash
docker-compose up -d
```

**4. Criar as tabelas no banco (primeira vez)**

```powershell
# Windows (PowerShell)
$env:DATABASE_URL="postgresql://vowgifts:password@localhost:5432/vowgifts_db"; npx prisma migrate dev --schema=./packages/database/prisma/schema.prisma --name init
```
```bash
# Linux / macOS
npm run db:migrate --workspace=@vowgifts/database
```

**5. Iniciar a API**

> ⚠️ **Dica**: No Windows, se você encontrar erro de porta em uso (`EADDRINUSE: 3001`), use `netstat -ano | findstr :3001` e `taskkill /F /PID <pid>` para liberar.

```powershell
# Windows (PowerShell) - Rodando via monorepo
npm run start --workspace=@vowgifts/api
```
```bash
# Linux / macOS
npm run start --workspace=@vowgifts/api
```

**6. Acessar**
- **API**: http://localhost:3001/api/v1
- **Swagger Docs**: http://localhost:3001/api/docs

---

## 📦 Módulos do Backend (`apps/api`)

| Módulo | Rota Base | Descrição |
|--------|-----------|-----------|
| `auth` | `/api/v1/auth` | Registro, Login, JWT |
| `users` | `/api/v1/users` | Perfil do casal |
| `weddings` | `/api/v1/weddings` | Dados do casamento + página pública |
| `gifts` | `/api/v1/gifts` | Lista híbrida + reserva atômica |
| `guests` | `/api/v1/guests` | Lista de convidados por grupo |
| `rsvp` | `/api/v1/rsvp` | Confirmação de presença + estatísticas |
| `groomsmen` | `/api/v1/groomsmen` | Manual dos Padrinhos |
| `payments` | `/api/v1/payments` | Pagamentos (Fase 5) |
| `financials` | `/api/v1/financials` | Carteira, transações, saque |

---

## 🌐 Pacotes Compartilhados (`packages/`)

### `@vowgifts/types`
Interfaces TypeScript compartilhadas entre frontend e backend:
- `AuthenticatedUser`, `JwtPayload`, `AuthTokens`
- `PublicWedding`, `WeddingTheme`, `WeddingPackage`
- `GiftItem`, `GiftReservation`
- `Guest`, `RsvpResponse`, `Groomsman`
- `Transaction`, `Payout`, `WalletSummary`
- `ApiResponse<T>`, `PaginatedResponse<T>`

### `@vowgifts/database`
- Schema Prisma (`schema.prisma`)
- Re-exporta o `@prisma/client` gerado

---

## 🛡️ Autenticação

- **Estratégia**: JWT + Passport
- **Tokens**: Access Token (7 dias) + Refresh Token (30 dias)
- **Proteção de rotas**: Decorator `@UseGuards(JwtAuthGuard)`
- **Usuário atual**: Decorator `@CurrentUser()` em qualquer controller

```typescript
// Exemplo de rota protegida
@UseGuards(JwtAuthGuard)
@Get('profile')
getProfile(@CurrentUser() user: AuthenticatedUser) {
  return this.usersService.findById(user.id);
}
```

---

## 💰 Planos e Preços

| Plano | Preço | Recursos |
|-------|-------|----------|
| **Essencial** | R$ 149,90 | Até 30 itens na lista |
| **Premium** | R$ 349,90 | Ilimitado + WhatsApp RSVP + domínio próprio |
| **VIP** | R$ 549,90 | Tudo do Premium + suporte personalizado |

> Taxa da plataforma sobre presentes virtuais: **3,99%**

---

## 📅 Roadmap — 7 Meses até o MVP

| Fase | Duração | O que será feito |
|------|---------|-----------------|
| **1 — Planning** | ✅ Concluído | Arquitetura, tech stack, plano |
| **2 — Setup** | ✅ Concluído | Monorepo, Docker, configs |
| **3 — Backend** | ✅ Concluído | Todos os 9 módulos NestJS |
| **4 — Frontend** | Mês 2-3 | Next.js + 5 templates + dashboard |
| **5 — Integrações** | Mês 4 | Stripe, Pagar.me, WhatsApp, Resend |
| **6 — Testes** | Mês 5 | Unit + E2E + QA |
| **7 — Beta** | Mês 6-7 | Lançamento Recife, feedback, ajustes |

---

## 📝 Convenções de Código

- **Idioma dos comentários**: Inglês (padrão internacional + acessível para Gabriela)
- **Validação**: `class-validator` + `class-transformer` em todos os DTOs
- **Erros**: Global `HttpExceptionFilter` — resposta sempre `{ success, statusCode, message }`
- **Respostas**: Global `ResponseInterceptor` — sempre `{ success, statusCode, data }`
- **Variáveis de ambiente**: Sempre via `ConfigService`, nunca `process.env` diretamente
- **Dinheiro**: Sempre em **centavos (Int)** no banco de dados

---

## 🤝 Contribuição (entre os fundadores)

```bash
# Criar branch para nova feature
git checkout -b feature/nome-da-feature

# Commit seguindo convenção
git commit -m "feat: adiciona endpoint de reserva de presente"

# Tipos de commit: feat, fix, docs, refactor, test, chore
```

---

*Feito com 💜 em Recife, Brasil — Fevereiro 2026*
