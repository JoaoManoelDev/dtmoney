import { useState } from 'react'

import { Header } from './components/Header'
import { Summary } from './components/Summary'
import { TransactionsTable } from './components/TransactionsTable'
import { TransactionModal } from './components/TransactionModal'
import { loadTransactions, storageKey, type Transaction, type TransactionInput } from './transactions'

export function App() {
  const [storedTransactions, setTransactions] = useState(loadTransactions)
  const [isOpen, setIsOpen] = useState(false)
  const [saveError, setSaveError] = useState(false)
  const transactions = storedTransactions ?? []

  function closeModal() {
    setIsOpen(false)
    setSaveError(false)
  }

  function saveTransactions(updated: Transaction[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated))
      setTransactions(updated)
      closeModal()
    } catch {
      setSaveError(true)
    }
  }

  function submitTransaction(data: TransactionInput) {
    const id = crypto.randomUUID?.() ?? Date.now().toString()
    const transaction = { ...data, id, createdAt: new Date().toISOString() }
    saveTransactions([transaction, ...transactions])
  }

  return (
    <>
      <Header onNew={() => setIsOpen(true)} />
      <main className="page-width -mt-20 pb-12">
        <Summary transactions={transactions} />
        {storedTransactions === null && (
          <p role="alert" className="mt-6 text-sm text-expense">
            Não foi possível ler os dados deste navegador. Salvar uma nova transação substituirá os dados anteriores.
          </p>
        )}
        <TransactionsTable transactions={transactions} />
      </main>
      {isOpen && (
        <TransactionModal
          onClose={closeModal}
          onSubmit={submitTransaction}
          saveError={saveError}
        />
      )}
    </>
  )
}
