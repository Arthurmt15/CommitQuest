# ADR 0001: monorepo com domínio compartilhado

## Status

Aceita.

## Decisão

Usar npm workspaces e manter as regras de gamificação em
`packages/domain`. API e interface ficam em aplicações independentes.

## Consequências

As regras podem ser testadas sem frameworks e reutilizadas com tipos
consistentes. Em contrapartida, mudanças públicas no domínio exigem validação
nas duas aplicações.
