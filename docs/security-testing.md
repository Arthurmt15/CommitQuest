# Estratégia de testes de segurança

## Controles automatizados

| Categoria | Ferramenta | Execução |
| --- | --- | --- |
| Dependências | npm audit, Dependabot e Trivy | commit e semanal |
| Código inseguro | Semgrep | commit e semanal |
| Segredos | Trivy e TruffleHog | commit e semanal |
| Aplicação web | OWASP ZAP | manual e semanal |
| Headers e abuso | Vitest e Supertest | todo commit |

Os workflows têm permissões mínimas e falham ao encontrar vulnerabilidades
relevantes. O DAST ataca somente a aplicação iniciada dentro do runner.

## Cenários cobertos atualmente

- headers CSP, HSTS, anti-MIME sniffing e anti-clickjacking;
- ausência do header que revela Express;
- rejeição de payloads básicos de injeção e XSS;
- bloqueio de `.env` e `.git`;
- rate limiting global;
- auditoria de dependências, código, configuração e histórico Git.

Esses testes são uma defesa inicial, não uma prova de ausência de falhas.

## Cenários bloqueados pelo estágio atual

Os itens abaixo exigem autenticação e persistência, ainda não implementadas:

- IDOR entre usuários e projetos;
- expiração, revogação e adulteração de tokens;
- cookies `HttpOnly`, `Secure` e `SameSite`;
- CSRF em operações autenticadas;
- força bruta no login e recuperação de senha;
- injeção SQL no adaptador PostgreSQL.

Cada cenário deverá ser implementado junto da funcionalidade correspondente,
antes de ela ser considerada concluída.

## Execução local

```bash
npm test
npm run audit:security
```

O ZAP completo roda pelo workflow **Segurança dinâmica**, manualmente ou toda
segunda-feira. Testes ofensivos nunca devem ser apontados para sistemas sem
autorização explícita.
