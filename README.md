# Desafio k6 — Testes de Performance em API de eCommerce

## Sobre o projeto

Projeto desenvolvido para aplicar conceitos de testes de performance com **Grafana k6** em uma API de eCommerce.

O objetivo é avaliar o comportamento da API sob diferentes condições de carga, utilizando cenários de execução, métricas personalizadas e análise de desempenho e erros.

## Estrutura do projeto

```text
desafio-k6-ecommerce-performance/
├── api/
│   ├── src/
│   ├── tests/
│   ├── package.json
│   └── README.md
├── docs/
│   └── evidencias-bonus.md
├── reports/
│   └── k6-dashboard.html
├── test/
│   └── k6/
│       ├── config/
│       │   └── env.js
│       ├── data/
│       │   ├── products.json
│       │   └── search-terms.json
│       ├── helpers/
│       │   └── auth.js
│       ├── metrics/
│       │   └── custom.js
│       ├── scenarios/
│       │   ├── closed-model.js
│       │   ├── open-model.js
│       │   └── orders-errors.js
│       └── tests/
│           ├── registration-flow.js
│           └── smoke.js
├── .gitignore
└── README.md
```

## Tecnologias utilizadas

- Grafana k6
- Node.js
- JavaScript
- Express
- Swagger
- API REST
- Git e GitHub

## Pré-requisitos

- Node.js 18 ou superior
- npm
- Grafana k6 instalado

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/adrianabeneduzzi/desafio-k6-ecommerce-performance.git
cd desafio-k6-ecommerce-performance
```

### 2. Instalar as dependências da API

```bash
cd api
npm ci
```

### 3. Iniciar a API

```bash
npm start
```

A API ficará disponível em:

```text
http://localhost:3000
```

A documentação Swagger estará disponível em:

```text
http://localhost:3000/api-docs/
```

O Swagger fica disponível localmente após iniciar a API.

### 4. Executar os testes de performance

Com a API em execução, abra outro terminal na pasta raiz do projeto.

**Teste de fumaça:**

```bash
k6 run test/k6/tests/smoke.js
```

**Fluxo de cadastro:**

```bash
k6 run test/k6/tests/registration-flow.js
```

**Modelo fechado — Closed Model:**

```bash
k6 run test/k6/scenarios/closed-model.js
```

**Modelo aberto — Open Model:**

```bash
k6 run test/k6/scenarios/open-model.js
```

**Cenário de erros em pedidos:**

```bash
k6 run test/k6/scenarios/orders-errors.js
```

## Dashboard HTML

Para executar o cenário de modelo aberto e gerar o dashboard HTML:

```bash
K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_PERIOD=1s \
K6_WEB_DASHBOARD_EXPORT=reports/k6-dashboard.html \
k6 run test/k6/scenarios/open-model.js
```

Após a execução, o relatório HTML será gerado na pasta `reports/`.

## Conceitos aplicados

| Conceito | Aplicação no projeto |
|---|---|
| Ramp-up e ramp-down | Aumento e redução gradual da carga por meio de `stages`. |
| Think Time | Tempo de espera entre as requisições utilizando `sleep`. |
| Checks | Verificações das respostas e dos resultados das requisições. |
| Thresholds | Limites definidos para avaliar os critérios de desempenho. |
| Dados dinâmicos | Geração de dados únicos durante o fluxo de cadastro. |
| Reutilização de dados | Aproveitamento do token JWT obtido em uma requisição para autenticar outras. |
| Variáveis de ambiente | Configurações externas para execução dos testes. |
| Dados externos | Leitura de arquivos JSON utilizando `SharedArray`. |
| Função de preparação (`setup`) | Preparação de dados antes da execução dos cenários. |
| Métricas personalizadas | Criação de métricas para acompanhar os resultados dos testes. |
| Modelo fechado (Closed Model) | Controle da carga por quantidade de usuários virtuais (VUs). |
| Modelo aberto (Open Model) | Controle da carga por taxa de chegada de requisições. |
| Modularização | Organização dos testes em arquivos de configuração, dados, helpers, métricas e cenários. |

## Resultados e evidências

O projeto inclui um dashboard HTML com os resultados de uma execução de teste de performance e um documento com as evidências dos cenários de degradação identificados.

- [Dashboard HTML](reports/k6-dashboard.html)
- [Evidências do desafio bônus](docs/evidencias-bonus.md)

## Repositório

[GitHub — desafio-k6-ecommerce-performance](https://github.com/adrianabeneduzzi/desafio-k6-ecommerce-performance)