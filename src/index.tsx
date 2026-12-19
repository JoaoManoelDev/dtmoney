import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { createServer, Model } from 'miragejs'
import { App } from './App'
import { TransactionsProvider } from './hooks/useTransactions'
import './styles/global.css'

createServer({

  models: {
    transaction: Model
  },

  seeds(server) {
    server.db.loadData({
      transactions: [
        {
          id: 1,
          title: 'Freelancer de website',
          type: 'deposit',
          category: 'Dev',
          amountInCents: 600000,
          createdAt: new Date('2022-02-01 09:00:00')
        },
        {
          id: 2,
          title: 'Aluguel',
          type: 'withdraw',
          category: 'Casa',
          amountInCents: 100000,
          createdAt: new Date('2022-02-05 09:00:00')
        },
      ]
    })
  },

  routes() {
    this.namespace = 'api'

    this.get('transactions', () => {
      return this.schema.all('transaction')

    })

    this.post('transactions', (schema, request) => {
      const data = JSON.parse(request.requestBody)

      return schema.create('transaction', data)
    })
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TransactionsProvider>
      <App />
    </TransactionsProvider>
  </StrictMode>,
)
