# CommitQuest

Transforme sua jornada no GitHub em uma aventura. Commits geram experiência,
pull requests vencem desafios e projetos se tornam mundos exploráveis.

## Estado do projeto

O primeiro incremento entrega o domínio de gamificação, uma API de prévia e
uma interface demonstrativa. OAuth do GitHub, persistência e sincronização
serão adicionados nos próximos incrementos.

## Arquitetura

O monorepo separa apresentação, aplicação e domínio:

```text
apps/
  api/       API NestJS
  web/       interface Next.js
packages/
  domain/    regras de negócio sem dependências de frameworks
docs/
  adr/       decisões arquiteturais
```

Consulte [`docs/architecture.md`](docs/architecture.md) para detalhes.

## Requisitos

- Node.js 22 ou superior
- npm 10 ou superior
- Docker, para PostgreSQL e Redis

## Como executar

```bash
npm install
npm run dev:api
npm run dev:web
```

A API usa `http://localhost:3001` e a interface `http://localhost:3000`.

Para subir os serviços de infraestrutura:

```bash
docker compose up -d
```

## Qualidade

```bash
npm test
npm run typecheck
npm run build
npm run audit:security
```

## Segurança

Nunca envie `.env` ao Git. Use `.env.example` como referência. Vulnerabilidades
podem ser comunicadas de forma privada seguindo [`SECURITY.md`](SECURITY.md).
Os testes automatizados estão descritos em
[`docs/security-testing.md`](docs/security-testing.md).

## Roadmap

- [x] Regras de experiência e níveis
- [x] Prévia pública de um aventureiro
- [x] Landing page responsiva
- [ ] OAuth e integração com GitHub
- [ ] Persistência PostgreSQL
- [ ] Sincronização assíncrona com Redis
- [ ] Conquistas e mapa de repositórios
- [ ] Perfil público compartilhável
