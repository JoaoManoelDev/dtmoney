import { useState } from 'react'

import { Header } from './components/Header'
import { Summary } from './components/Summary'
import { TransactionsTable } from './components/TransactionsTable'
import { TransactionModal } from './components/TransactionModal'
import { useTransactions } from './hooks/useTransactions'
import type { TransactionInput } from './transactions'

export function App() {
  const { transactions, createTransaction } = useTransactions()
  const [isOpen, setIsOpen] = useState(false)

  async function submitTransaction(data: TransactionInput) {
    await createTransaction(data)
    setIsOpen(false)
  }

  return (
    <>
      <Header onNew={() => setIsOpen(true)} />
      <main className="page-width -mt-20 pb-12">
        <Summary transactions={transactions} />
        <TransactionsTable transactions={transactions} />
      </main>
      {isOpen && (
        <TransactionModal
          onClose={() => setIsOpen(false)}
          onSubmit={submitTransaction}
        />
      )}
    </>
  )
}
