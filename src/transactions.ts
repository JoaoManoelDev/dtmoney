export interface Transaction {
  id: number
  title: string
  amount: number
  type: string
  category: string
  createdAt: string
}

export type TransactionInput = Omit<Transaction, 'id' | 'createdAt'>

export function getSummary(transactions: Transaction[]) {
  let deposits = 0
  let withdrawals = 0

  for (const transaction of transactions) {
    if (transaction.type === 'deposit') deposits += transaction.amount
    else withdrawals += transaction.amount
  }

  return { deposits, withdrawals, total: deposits - withdrawals }
}

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatMoney(amount: number) {
  return currency.format(amount).replace('\u00a0', ' ')
}
