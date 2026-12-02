# CatalogFlow

Valide sua planilha de produtos antes de enviar para a loja virtual ou o marketplace.

![Tela do CatalogFlow mostrando a planilha de exemplo com os problemas destacados](docs/preview.png)

**Demonstração:** https://catalogflow-raizdigital.netlify.app

## O problema

Quem vende online conhece a cena: a planilha tem um SKU repetido, um preço digitado errado
ou um código de barras inválido, o cadastro falha na loja ou no marketplace, e o erro só
aparece depois do envio. O CatalogFlow aponta esses problemas antes, linha por linha.

## Funcionalidades

Versão 0.1:

- [x] Importar CSV separado por vírgula, ponto e vírgula ou tabulação, mantendo os acentos
      de arquivos em UTF-8 e dos salvos pelo Excel (Windows-1252)
- [x] Reconhecer as colunas automaticamente (Nome, SKU, Preço, Estoque, Categoria, EAN e
      Descrição), inclusive variações como "Preço de venda" ou "Código"
- [x] Validar campos obrigatórios, preço, estoque, EAN (dígito verificador) e SKU ou nome
      repetidos
- [x] Mostrar os produtos numa tabela com os problemas destacados e filtrar só as linhas
      com problema
- [x] Editar a célula na tabela e validar de novo
- [x] Exportar o CSV corrigido, com as mesmas colunas e o mesmo separador da planilha
      original, pronto para abrir no Excel

## Privacidade

A planilha é lida no próprio navegador. Nenhum dado é enviado para servidor.

## Tecnologias

React 19, TypeScript, Vite, Tailwind CSS, Papa Parse, Vitest, oxlint, Prettier,
GitHub Actions e Netlify.

## Como rodar no seu computador

Pré-requisito: [Node.js 26](https://nodejs.org/) (versão LTS).

```bash
git clone https://github.com/7JotaDev/catalogflow.git
cd catalogflow
npm install
npm run dev
```

| Comando              | O que faz                                 |
| -------------------- | ----------------------------------------- |
| `npm run dev`        | Abre o projeto em modo de desenvolvimento |
| `npm test`           | Roda os testes uma vez                    |
| `npm run test:watch` | Roda os testes de novo a cada alteração   |
| `npm run lint`       | Procura erros comuns no código            |
| `npm run format`     | Formata o código com o Prettier           |
| `npm run build`      | Gera a versão final, na pasta `dist`      |

## Como o código está organizado

As regras de negócio ficam separadas da interface, em `src/lib`, e cada uma tem testes.
O caminho completo, do arquivo até a tabela, está explicado em
[docs/arquitetura.md](docs/arquitetura.md).

## Decisões técnicas

- **Tudo no navegador:** sem servidor, sem custo de hospedagem, e a planilha do lojista
  nunca sai do computador dele.
- **Valores guardados como texto:** a validação decide o que é válido, e a exportação
  devolve exatamente o que o usuário vê na tela.
- **Preço em centavos:** o preço é convertido para um número inteiro de centavos antes de
  ser validado, para evitar erros de arredondamento com decimais.
- **Codificação do arquivo:** o arquivo é lido primeiro como UTF-8 e, se não for, como
  Windows-1252, que é o padrão do Excel no Brasil.
- **Exportação fiel à planilha original:** colunas que o CatalogFlow não conhece continuam
  no arquivo exportado, e o arquivo começa com a marca de UTF-8 (BOM) para o Excel mostrar
  os acentos certos.
- **Regras como funções puras:** cada regra recebe um produto e devolve uma lista de
  problemas. Isso deixa as regras fáceis de testar e de acrescentar.

## Próximos passos

- Ler arquivos Excel (XLSX)
- Regras específicas por plataforma de venda
- Visualização em cartões no celular
- Identificar nomes parecidos, não só iguais

## Autor

João Abdon · Salvador, BA · [raizdigital71.netlify.app](https://raizdigital71.netlify.app)

## English summary

CatalogFlow is a browser-based tool that checks product spreadsheets (CSV) before they are
uploaded to online stores and marketplaces. It flags missing required fields, invalid
prices and stock values, invalid EAN/GTIN barcodes (check digit) and duplicate SKUs or
names. Files never leave the browser. Built with React, TypeScript, Vite and Vitest.

## Licença

[MIT](LICENSE)
