const CHECKS = [
  {
    title: 'Campos obrigatórios',
    detail: 'Nome, SKU e preço preenchidos em todas as linhas.',
  },
  { title: 'Preço', detail: 'Número maior que zero, escrito como 49,90 ou R$ 1.299,90.' },
  { title: 'Estoque', detail: 'Número inteiro, de zero para cima.' },
  { title: 'EAN', detail: 'Tamanho certo e dígito verificador válido.' },
  {
    title: 'Duplicados',
    detail: 'SKU ou nome repetidos, mesmo com acentos e maiúsculas diferentes.',
  },
]

export function Intro() {
  return (
    <section>
      <h1 className="max-w-xl font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
        Sua planilha de produtos, conferida antes de ir para a loja.
      </h1>
      <p className="mt-4 max-w-xl text-texto-2">
        O CatalogFlow lê o seu CSV, aponta o que vai dar erro no cadastro e deixa você
        corrigir na própria tabela.
      </p>

      <h2 className="mt-8 text-xs font-semibold tracking-[0.12em] text-texto-2 uppercase">
        O que é conferido
      </h2>
      <dl className="mt-3 divide-y divide-linha border-y border-linha">
        {CHECKS.map((check) => (
          <div key={check.title} className="grid gap-1 py-2.5 sm:grid-cols-[11rem_1fr]">
            <dt className="font-semibold">{check.title}</dt>
            <dd className="text-texto-2">{check.detail}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 flex items-center gap-2 text-sm text-verde">
        <span aria-hidden="true" className="size-2 rounded-full bg-verde" />A planilha é
        lida no seu navegador. Nada é enviado para servidor.
      </p>
    </section>
  )
}
