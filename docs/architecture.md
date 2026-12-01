# Arquitetura

## Contextos iniciais

- **Identity:** autenticação e vínculo com o GitHub.
- **Gamification:** jogadores, contribuições, experiência e níveis.
- **World:** representação visual de repositórios, missões e conquistas.

O primeiro incremento implementa apenas Gamification. Essa divisão evita
acoplamento prematuro com OAuth, banco de dados e API do GitHub.

## Fluxo

1. A camada HTTP valida os dados recebidos.
2. O serviço de aplicação coordena o caso de uso.
3. O agregado `Player` protege as invariantes do domínio.
4. Adaptadores futuros persistirão os resultados e publicarão eventos.

## Regras de dependência

- O domínio não conhece NestJS, Next.js, banco de dados ou GitHub.
- Aplicações dependem do domínio por contratos públicos.
- Infraestrutura implementa portas definidas pelas camadas internas.
- Arquivos escritos manualmente permanecem abaixo de 300 linhas.
