<p align="center">
  <img src="docs/images/dt-money.png" alt="dt money" width="100%">
</p>

<p align="center">
  <strong>Finanças pessoais no navegador</strong><br>
  Registre entradas e saídas em reais, organize seus gastos por categoria e acompanhe o saldo.
</p>

<p align="center">
  <a href="#recursos">Recursos</a> ·
  <a href="#tecnologias">Tecnologias</a> ·
  <a href="#como-executar">Executar</a> ·
  <a href="#testes">Testes</a>
</p>

![Painel do dt money com quatro transações, R$ 6.650,00 em entradas, R$ 2.148,75 em saídas e saldo de R$ 4.501,25](docs/images/painel.png)

## Recursos

- **Acompanhe o saldo** e os totais de entradas e saídas a cada alteração na lista.
- **Cadastre uma transação** com título, valor, tipo e categoria. Ao digitar `11990`, o campo exibe **R$ 119,90**.
- **Edite pelo ícone de lápis** para corrigir os dados sem alterar a data original do lançamento.
- **Exclua pela lixeira** e confira o título e o valor antes de confirmar a remoção.

<p align="center">
  <a href="docs/images/celular.png"><img src="docs/images/celular.png" width="32%" alt="Painel com o resumo e a lista de transações no celular"></a>
  <a href="docs/images/cadastro.png"><img src="docs/images/cadastro.png" width="32%" alt="Cadastro de uma conta de internet de R$ 119,90 como saída"></a>
  <a href="docs/images/exclusao.png"><img src="docs/images/exclusao.png" width="32%" alt="Confirmação para excluir uma despesa de supermercado de R$ 348,75"></a>
</p>
<p align="center"><em>Painel, cadastro e exclusão no celular. Selecione uma tela para ampliar.</em></p>

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| React 19 e TypeScript 6 | [Componentes](src/components/), estado da interface e tipos das transações |
| Vite 8 | [Servidor de desenvolvimento](vite.config.ts) e build de produção |
| Tailwind CSS 4, Lucide React e Poppins | [Estilos](src/styles/global.css), ícones e tipografia local |
| React Hook Form e Zod | Controle e validação dos campos do [formulário](src/components/TransactionModal/index.tsx) |
| `Intl` | Formatação de valores em reais e datas no padrão brasileiro |
| `localStorage` | Persistência das transações no navegador |
| `node:test` | Testes automatizados das regras de negócio |

## Como executar

Você precisa de **Git**, **Node.js 22.12 ou superior** e **npm**.

```bash
git clone https://github.com/JoaoManoelDev/dtmoney.git
cd dtmoney
npm ci
npm start
```

Abra [localhost:3000](http://localhost:3000). No primeiro acesso, você verá duas transações de exemplo que pode editar ou excluir. As capturas acima usam dados fictícios de demonstração.

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Inicia o mesmo servidor de desenvolvimento que `npm start` |
| `npm run build` | Verifica os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Abre uma prévia local do último build |

### Onde ficam os dados?

A cada alteração, o [aplicativo](src/App.tsx) salva a lista na chave `dtmoney:transactions` do `localStorage`. Se você excluir todas as transações, a lista continuará vazia após recarregar a página.

> [!IMPORTANT]
> Os dados ficam no navegador e não são sincronizados entre dispositivos. Se você mudar de navegador, perfil ou porta, verá outra lista. Limpar os dados do site apaga as transações.

## Testes

```bash
npm test
```

Os [testes automatizados](tests/transactions.test.ts) cobrem a máscara monetária, a validação dos campos, o cálculo do saldo e a leitura de dados locais vazios ou inválidos.

O [cálculo do saldo](src/transactions.ts) usa centavos inteiros para evitar erros de arredondamento. Um dos testes verifica que uma entrada de R$ 1.200,50 e uma saída de R$ 1.200,51 resultam em **−R$ 0,01**.

---

<p align="center">Desenvolvido por <a href="https://github.com/JoaoManoelDev">João Manoel</a></p>
