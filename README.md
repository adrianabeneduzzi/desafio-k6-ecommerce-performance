# desafio-k6-ecommerce-performance

Desafio de testes de performance com Grafana k6 na API de eCommerce.

## Sobre o projeto

Projeto desenvolvido para aplicar conceitos de testes de performance com Grafana k6 em uma API de eCommerce. Inclui testes funcionais, fluxo de cadastro, modelo de carga fechado, modelo de carga aberto e análise de degradação de desempenho.

## Tecnologias

- Grafana k6
- Node.js
- Express
- JavaScript
- JSON
- GitHub Codespaces

## Estrutura do projeto

```text
.
├── api/                         # API utilizada nos testes
├── docs/
│   └── evidencias-bonus.md      # Evidências da degradação
├── reports/
│   └── k6-dashboard.html        # Dashboard HTML do k6
└── test/k6/
    ├── config/
    │   └── env.js               # Configurações e variáveis
    ├── data/
    │   ├── products.json        # Dados externos de produtos
    │   └── search-terms.json    # Termos de pesquisa
    ├── helpers/
    │   └── auth.js              # Autenticação e JWT
    ├── metrics/
    │   └── custom.js            # Métricas personalizadas
    ├── scenarios/
    │   ├── closed-model.js      # Modelo de carga fechado
    │   ├── open-model.js        # Modelo de carga aberto
    │   └── orders-errors.js     # Degradação e erros
    └── tests/
        ├── registration-flow.js # Cadastro e autenticação
        └── smoke.js             # Teste básico da API
```

## Como executar

### 1. Iniciar a API

Em um terminal, execute:

```bash
cd api
npm ci
npm start
```

A API ficará disponível em `http://localhost:3000`.

### 2. Executar os testes

Em outro terminal, na raiz do projeto:

```bash
k6 run test/k6/tests/smoke.js
```

```bash
k6 run test/k6/tests/registration-flow.js
```

```bash
k6 run test/k6/scenarios/closed-model.js
```

```bash
k6 run test/k6/scenarios/open-model.js
```

```bash
k6 run test/k6/scenarios/orders-errors.js
```

É necessário ter Node.js, npm e Grafana k6 instalados.

### 3. Gerar o dashboard HTML

Para executar o modelo aberto e exportar o dashboard:

```bash
K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_PERIOD=1s \
K6_WEB_DASHBOARD_EXPORT=reports/k6-dashboard.html \
k6 run test/k6/scenarios/open-model.js
```

O arquivo gerado ficará em `reports/k6-dashboard.html`.

## Variáveis de ambiente

As configurações estão centralizadas em `test/k6/config/env.js`.

| Variável | Finalidade |
|---|---|
| `BASE_URL` | Endereço da API |
| `K6_USER_EMAIL` | E-mail utilizado na autenticação |
| `K6_USER_PASSWORD` | Senha utilizada na autenticação |
| `THINK_TIME` | Intervalo entre as requisições |

Valores padrão são definidos no próprio arquivo de configuração.

## Conceitos obrigatórios aplicados

| Conceito | Implementação |
|---|---|
| 1. Ramp-up e ramp-down | `stages` em `scenarios/closed-model.js` |
| 2. Think Time | `sleep()` nos testes e cenários |
| 3. Checks | Validação de respostas e regras com `check()` |
| 4. Thresholds | Critérios de aprovação em `options.thresholds` |
| 5. Dados dinâmicos únicos | Cadastro com identificador único em `tests/registration-flow.js` |
| 6. Reutilização de dados entre requisições | Captura e reutilização do JWT em `helpers/auth.js` e `setup()` |
| 7. Variáveis de ambiente | `config/env.js` e `__ENV` |
| 8. Arquivos externos e SharedArray | JSON em `data/` carregados com `SharedArray` |
| 9. setup() | Preparação e autenticação antes da execução dos cenários |
| 10. Métricas personalizadas | `metrics/custom.js` |
| 11. Modelo fechado | `scenarios/closed-model.js`, com `ramping-vus` |
| 12. Modelo aberto | `scenarios/open-model.js`, com `constant-arrival-rate` |
| 13. Modularização | Separação de configurações, dados, helpers, métricas, testes e cenários |

## Evidências e resultados

### Dashboard

Dashboard HTML gerado a partir da execução do modelo aberto:

[`reports/k6-dashboard.html`](reports/k6-dashboard.html)

### Bônus — Degradação de desempenho

Foram identificados dois endpoints com degradação:

- `GET /products`: latência média superior a 400 ms durante o teste de carga.
- `GET /orders`: ocorrência de erros HTTP 503 provocados pela degradação simulada da API.

Os resultados, métricas, condições de execução e evidências estão documentados em:

[`docs/evidencias-bonus.md`](docs/evidencias-bonus.md)

## API utilizada

A API didática de eCommerce está incluída no projeto, permitindo que os testes sejam executados localmente e reproduzidos em outro ambiente.

Documentação Swagger disponível em:

`http://localhost:3000/api-docs/` (disponível após iniciar a API localmente)
