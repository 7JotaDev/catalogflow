# Arquitetura

O CatalogFlow roda inteiro no navegador. O arquivo passa por uma sequência de etapas, e
cada etapa é uma função pequena em `src/lib`, com testes ao lado.

```mermaid
flowchart LR
  A[Arquivo CSV] --> B["decodeCsvBytes<br/>UTF-8 ou Windows-1252"]
  B --> C["parseCsv<br/>cabeçalho e linhas"]
  C --> D["mapColumns<br/>qual coluna é qual campo"]
  D --> E["toProducts<br/>lista de produtos"]
  E --> F["validateProducts<br/>regras de validação"]
  F --> G["ProductTable<br/>tabela na tela"]
  G -- "edição" --> H["updateProduct<br/>lista nova de produtos"]
  H --> F
  G -- "Exportar CSV" --> I["toCsv e downloadCsv<br/>CSV corrigido"]
```

## Pastas

| Pasta / arquivo               | Responsabilidade                                                 |
| ----------------------------- | ---------------------------------------------------------------- |
| `src/types/product.ts`        | Tipos e constantes do domínio: campos, rótulos, problemas        |
| `src/lib/file.ts`             | Converter os bytes do arquivo em texto                           |
| `src/lib/csv.ts`              | Separar cabeçalho e linhas (usa Papa Parse)                      |
| `src/lib/columns.ts`          | Reconhecer as colunas e montar os produtos                       |
| `src/lib/loadCatalog.ts`      | Juntar as etapas acima e avisar sobre colunas faltando ou extras |
| `src/lib/price.ts`            | Converter preço escrito por pessoas em centavos                  |
| `src/lib/ean.ts`              | Conferir o dígito verificador de códigos de barras               |
| `src/lib/edit.ts`             | Trocar o valor de uma célula sem alterar a lista original        |
| `src/lib/export.ts`           | Montar o CSV corrigido com as colunas da planilha original       |
| `src/lib/download.ts`         | Fazer o navegador baixar o arquivo                               |
| `src/lib/validation/`         | Uma regra por arquivo e o `index.ts`, que roda todas             |
| `src/components/`             | Peças da interface: área de upload, resumo e tabela              |
| `src/App.tsx`                 | Estado da tela: arquivo carregado, problemas, filtro e edição    |
| `public/exemplo-produtos.csv` | Planilha fictícia usada na demonstração                          |

## Como funciona uma regra de validação

Toda regra que olha um produto por vez tem o mesmo formato: recebe um `Product` e devolve
uma lista de `Issue`. Lista vazia significa que está tudo certo.

```ts
export function checkStock(product: Product): Issue[] {
  const value = product.values.stock
  if (value === '' || /^\d+$/.test(value)) return []
  return [{ row: product.row, field: 'stock', code: 'invalid_stock', message: '...' }]
}
```

A regra de duplicados é diferente porque precisa olhar todos os produtos juntos, então
recebe a lista inteira.

## Como acrescentar uma regra nova

1. Crie o arquivo em `src/lib/validation/`, seguindo o formato acima.
2. Acrescente o código do problema no tipo `IssueCode`, em `src/types/product.ts`.
3. Inclua a função na lista `ROW_RULES`, em `src/lib/validation/index.ts`.
4. Escreva os testes: um caso válido e pelo menos um inválido.
5. Se fizer sentido, coloque um exemplo do problema em `public/exemplo-produtos.csv`. O
   teste da planilha de exemplo vai pedir que o novo código apareça na lista esperada.

## Por que a validação fica fora do componente

Os problemas são calculados com `useMemo` a partir da lista de produtos. A tela não guarda
os problemas: ela recalcula sempre que os produtos mudam. Por isso a edição de células é
simples: `updateProduct` devolve uma lista nova de produtos, e a validação acompanha
sozinha.
