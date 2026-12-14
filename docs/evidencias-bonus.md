# Evidências de degradação de desempenho — Desafio k6

## Ambiente

- API: eCommerce Performance Lab
- Ferramenta: Grafana k6 v2.4.0
- Execução: ambiente local no GitHub Codespaces
- Data: 13/12/2026

## 1. Latência elevada — GET /products

**Critério:** latência média superior a 400 ms.

Configuração:
- Executor: constant-arrival-rate
- Taxa planejada: 65 iterações por segundo
- Duração: 20 segundos
- VUs pré-alocados: 70
- Máximo de VUs: 100

Resultados:
- Requisições concluídas: 1.301
- Taxa efetiva: 62,54 requisições/s
- Latência média: 769,6 ms
- Mediana: 800,61 ms
- P90: 801,49 ms
- P95: 801,88 ms
- Latência máxima: 803,98 ms
- Erros HTTP: 0%
- Checks aprovados: 100%

**Conclusão:** o endpoint apresentou latência média superior a 400 ms, atendendo ao critério de degradação de desempenho.

## 2. Erros de aplicação — GET /orders

**Critério:** taxa de erros de aplicação superior a 1%.

Configuração:
- Executor: constant-arrival-rate
- Taxa planejada: 35 iterações por segundo
- Duração: 20 segundos
- VUs pré-alocados: 10
- Máximo de VUs: 30
- Autenticação: JWT obtido pelo endpoint /auth/login

Resultados:
- Requisições HTTP totais: 702 (incluindo o login do setup)
- Amostras do endpoint avaliadas: 701
- Taxa efetiva: 34,99 requisições/s
- Respostas HTTP 503: 100
- Taxa de erros de aplicação: 14,26%
- Respostas HTTP 200: 601
- Checks aprovados: 100%

**Conclusão:** o endpoint apresentou 14,26% de erros de aplicação, acima do limite de 1%. As respostas 503 foram geradas pelo mecanismo de degradação da API, não por requisições inválidas.

## Considerações

Os dois endpoints foram avaliados separadamente, com cenários de carga independentes.

Os resultados demonstram:
- Degradação de latência em GET /products.
- Aumento de erros de aplicação em GET /orders.

Os valores apresentados correspondem às execuções registradas no terminal do k6.
