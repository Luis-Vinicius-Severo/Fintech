# Fintech

Dashboard financeiro desenvolvido com **React e TypeScript** para acompanhar vendas, analisar valores recebidos e em processamento e consultar os detalhes de cada transação.

A aplicação consome uma API externa de vendas e apresenta os dados por meio de indicadores financeiros, gráficos interativos e filtros por período.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## Demonstração

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/fde1fd15-7775-4d04-977b-f46832fd7e40" />


## Sobre o projeto

O Fintech é uma aplicação web voltada para o acompanhamento e a visualização de informações financeiras, oferecendo uma interface intuitiva para consulta de vendas e análise de transações.

O projeto aplica conceitos de componentização, gerenciamento de estado global, consumo de APIs REST, tipagem estática, navegação entre páginas e desenvolvimento de interfaces responsivas.

## Funcionalidades

- Dashboard com indicadores financeiros.
- Visualização do total de vendas.
- Acompanhamento dos valores recebidos e em processamento.
- Gráfico interativo de vendas por situação de pagamento.
- Filtros personalizados por intervalo de datas.
- Atalhos para seleção de períodos mensais.
- Listagem de vendas.
- Consulta individual de transações.
- Formatação monetária no padrão brasileiro (BRL).
- Interface responsiva.
- Navegação entre páginas.

### Indicadores financeiros

| Indicador | Descrição |
|-----------|-----------|
| Vendas | Valor total das vendas pagas e em processamento, excluindo transações com falha. |
| Recebido | Valor total das vendas com pagamento confirmado. |
| Processando | Valor total das vendas com pagamento em processamento. |

O gráfico financeiro apresenta os valores agrupados por dia, considerando três situações de pagamento:

- Pago.
- Processando.
- Falha.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|------------|------------|
| React | Desenvolvimento da interface e componentização. |
| TypeScript | Tipagem estática e segurança dos dados. |
| Vite | Ambiente de desenvolvimento e build. |
| React Router DOM | Gerenciamento de rotas e navegação. |
| Recharts | Construção de gráficos interativos. |
| Context API | Gerenciamento de estado compartilhado. |
| Fetch API | Comunicação com a API REST. |
| CSS3 | Estilização e responsividade. |
| ESLint | Análise estática de código. |

## Estrutura do projeto

O projeto é organizado por responsabilidades, separando componentes, páginas, contextos, hooks e recursos visuais.

```text
Fintech/
├── public/
├── docs/
│   └── dashboard.webp
├── src/
│   ├── assets/
│   ├── Components/
│   │   ├── DateInput.tsx
│   │   ├── DateRange.tsx
│   │   ├── GraficoVendas.tsx
│   │   ├── Header.tsx
│   │   ├── Loading.tsx
│   │   ├── MesBtn.tsx
│   │   ├── Meses.tsx
│   │   ├── Sidenav.tsx
│   │   └── VendaItem.tsx
│   ├── Context/
│   │   └── DataContext.tsx
│   ├── Hooks/
│   │   └── useFetch.tsx
│   ├── Pages/
│   │   ├── Resumo.tsx
│   │   ├── Vendas.tsx
│   │   └── Venda.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── Style.css
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Arquitetura

A aplicação utiliza uma arquitetura front-end baseada em SPA (Single Page Application), organizada em componentes reutilizáveis.

### Components

Componentes responsáveis pela construção da interface, incluindo filtros, gráficos, menus, indicadores de carregamento e elementos de vendas.

### Context

O `DataContext` centraliza o gerenciamento do período selecionado e dos dados de vendas, permitindo o compartilhamento de informações entre diferentes componentes.

### Hooks

O hook personalizado `useFetch` centraliza a comunicação com a API, sendo responsável por:

- Requisições HTTP.
- Gerenciamento do estado de carregamento.
- Captura de erros.
- Armazenamento dos dados recebidos.
- Cancelamento de requisições através do AbortController.

### Pages

Responsáveis pela apresentação das principais funcionalidades da aplicação.

## Fluxo de dados

```mermaid
flowchart TD
    A[Usuário] --> B[Filtro de período]
    B --> C[DataContext]
    C --> D[useFetch]
    D --> E[API REST]
    E --> D
    D --> C
    C --> F[Resumo financeiro]
    C --> G[Listagem de vendas]
    F --> H[Indicadores]
    F --> I[Gráfico de vendas]
```

## Rotas da aplicação

| Rota | Página | Descrição |
|------|--------|-----------|
| `/` | Resumo | Dashboard com indicadores e gráfico financeiro. |
| `/vendas` | Vendas | Listagem das vendas do período selecionado. |
| `/vendas/:id` | Detalhes | Consulta individual de uma transação. |

## Integração com API

A aplicação utiliza a API de vendas disponibilizada pela Origamid para consultar informações financeiras através de requisições HTTP.

**URL base:**

```text
https://data.origamid.dev
```

### Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/vendas/?inicio=AAAA-MM-DD&final=AAAA-MM-DD` | Consulta vendas por período. |
| GET | `/vendas/:id` | Consulta uma venda específica. |

### Modelo de dados

Os dados das vendas são representados utilizando TypeScript.

```typescript
export type IVenda = {
  id: string;
  nome: string;
  preco: number;
  status: 'pago' | 'processando' | 'falha';
  pagamento: 'boleto' | 'pix' | 'cartao';
  data: string;
  parcelas: number | null;
};
```

O projeto não necessita de um banco de dados próprio, pois as informações são obtidas através da API externa.

## Como executar o projeto

### Pré-requisitos

Antes de iniciar, é necessário possuir as seguintes ferramentas:

- Git
- Node.js 24.x (recomendado)
- npm

### 1. Clonar o repositório

```bash
git clone https://github.com/Luis-Vinicius-Severo/Fintech.git
```

### 2. Acessar o diretório

```bash
cd Fintech
```

### 3. Instalar as dependências

```bash
npm ci
```

### 4. Executar a aplicação

```bash
npm run dev
```

A aplicação estará disponível, por padrão, em:

```text
http://localhost:5173
```

## Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção após a checagem TypeScript. |
| `npm run lint` | Executa a análise estática do código. |
| `npm run preview` | Visualiza localmente a versão de produção. |

## Melhorias futuras

- [ ] Aprimorar o tratamento de erros e carregamento.
- [ ] Implementar validações nos filtros de datas.
- [ ] Adicionar testes automatizados.
- [ ] Aprimorar as configurações do TypeScript e ESLint.
- [ ] Implementar novas funcionalidades de análise financeira.
- [ ] Implementar as funcionalidades adicionais previstas no menu.

> O projeto encontra-se em desenvolvimento. As configurações de build e lint possuem ajustes pendentes, e as opções Webhooks, Configurações, Contato e Sair ainda não estão implementadas.

## Autor

**Luis Vinicius Severo**

Estudante de Análise e Desenvolvimento de Sistemas e desenvolvedor de software.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Luis-Vinicius-Severo)

## Créditos

API de vendas disponibilizada pela [Origamid](https://www.origamid.com/).

---

Desenvolvido por Luis Vinicius Severo.
