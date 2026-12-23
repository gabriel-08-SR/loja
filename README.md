# Financie Fácil Automóveis

Site da loja, feito com [Astro](https://astro.build). Precisa do Node 22 ou mais novo.

```sh
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site pronto na pasta dist/
```

## Mudar o estoque

Tudo fica em `src/data/estoque.json`. Cada veículo é um bloco `{ ... }`: apague o bloco quando vender, ou copie um existente para cadastrar outro. Páginas, filtros e a lista do financiamento se atualizam sozinhos.

- `id`: número único do veículo
- `tipo`: `"carro"` ou `"moto"`
- `preco`: só números, ex. `73900`. Use `null` para mostrar "Consulte o preço"
- `km`: só números. Use `null` se não souber
- `cambio`: `"Manual"`, `"Automático"` ou `null`
- `destaque`: `true` aparece na página inicial (até 8)
- `fotos`: endereços das fotos. A primeira é a capa. Para usar arquivos próprios, coloque em `public/fotos/` e escreva `"/fotos/nome.jpg"`

## Mudar telefone, horário e financiamento

Fica em `src/data/loja.json`. Em `taxaJurosMensal`, coloque a taxa ao mês (ex. `1.99`) para o simulador mostrar a parcela estimada. Com `null`, ele mostra só o valor a financiar.
