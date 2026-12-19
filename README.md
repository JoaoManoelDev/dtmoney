# dt money

Controle de entradas e saídas em reais com React, TypeScript, Vite e Tailwind CSS.
O formulário usa React Hook Form e Zod.

## Executar localmente

Use Node.js 22.12 ou superior e npm.

```sh
npm ci
npm start
```

Abra [localhost:3000](http://localhost:3000). Use `npm test` para testar as regras
das transações e `npm run build` para verificar os tipos e gerar a pasta `dist`.

## Dados

O app começa com duas transações de exemplo. Você pode editá-las ou excluí-las.
Cada alteração salva a lista no `localStorage` do navegador, na chave
`dtmoney:transactions`. A lista pode ficar vazia. Os dados ficam restritos ao
navegador e endereço usados e são perdidos se você limpar os dados do site.
