# VassCommerce

Frontend em React para o painel de produtos VassCommerce. O aplicativo consome a API REST para listar, filtrar, cadastrar, editar e excluir produtos.

## Requisitos

- Node.js 22 ou 24
- JDK 17 ou superior para executar a API

## Como executar

1. Inicie a API em um terminal, na pasta onde está o arquivo JAR:

   ```bash
   java -jar vasscommerce-api.jar
   ```

   A API deve estar disponível em `http://localhost:8080`.

2. Em outro terminal, na raiz deste projeto, instale as dependências e inicie o frontend:

   ```bash
   npm install
   npm run dev
   ```

3. Abra `http://localhost:5173`.

O proxy configurado no Vite encaminha as chamadas iniciadas em `/api` para a API na porta 8080.

## Funcionalidades

- **Vitrine:** lista produtos, mostra preço promocional e disponibilidade, filtra por categoria e permite busca pelo nome.
- **Formulário de produto:** permite cadastrar e editar; apresenta validações locais e mensagens de erro recebidas da API.
- **Exclusão:** pede confirmação antes de remover um produto.

## Estrutura do código

- `src/features/catalogo/`: telas, componentes, hooks, serviços e utilitários relacionados ao catálogo.
- `src/shared/api/`: cliente HTTP compartilhado.
- `src/shared/components/`: componentes reutilizáveis.
- `src/shared/utils/`: utilitários compartilhados, como formatação de moeda.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run lint`: verifica o código com Oxlint.
- `npm run build`: gera os arquivos de produção em `dist/`.
- `npm run preview`: serve a versão de produção localmente.

## Telas

### 1. Vitrine de produtos
![alt text](img/vitrine.jpg)

### 2. Erros de validação da API (HTTP 400)
![alt text](<img/campo invalido.jpg>)
![alt text](img/erro.jpg)

### 3. Erro de regra de negócio (HTTP 422)
![alt text](<img/viola regra de negocio.jpg>)
![alt text](img/422.jpg)

### 4. Cadastro concluído
![alt text](img/sucesso.jpg)
