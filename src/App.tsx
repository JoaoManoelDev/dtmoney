import { useState } from 'react'

import { Header } from './components/Header'
import { Summary } from './components/Summary'
import { TransactionsTable } from './components/TransactionsTable'
import { TransactionModal, type ModalState } from './components/TransactionModal'
import { loadTransactions, storageKey, type Transaction, type TransactionInput } from './transactions'

export function App() {
  const [storedTransactions, setTransactions] = useState(loadTransactions)
  const [modal, setModal] = useState<ModalState | null>(null)
  const [saveError, setSaveError] = useState(false)
  const transactions = storedTransactions ?? []

  function closeModal() {
    setModal(null)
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
    if (modal?.action === 'edit') {
      saveTransactions(transactions.map(transaction =>
        transaction.id === modal.transaction.id ? { ...transaction, ...data } : transaction,
      ))
    } else {
      const id = crypto.randomUUID?.() ?? Date.now().toString()
      const transaction = { ...data, id, createdAt: new Date().toISOString() }
      saveTransactions([transaction, ...transactions])
    }
  }

  return (
    <>
      <Header onNew={() => setModal({ action: 'create' })} />
      <main className="page-width -mt-20 pb-12">
        <Summary transactions={transactions} />
        {storedTransactions === null && (
          <p role="alert" className="mt-6 text-sm text-expense">
            Não foi possível ler os dados deste navegador. Salvar uma nova transação substituirá os dados anteriores.
          </p>
        )}
        <TransactionsTable
          transactions={transactions}
          onEdit={transaction => setModal({ action: 'edit', transaction })}
          onDelete={transaction => setModal({ action: 'delete', transaction })}
        />
      </main>
      {modal && (
        <TransactionModal
          modal={modal}
          onClose={closeModal}
          onSubmit={submitTransaction}
          onDelete={id => saveTransactions(transactions.filter(transaction => transaction.id !== id))}
          saveError={saveError}
        />
      )}
    </>
  )
}
