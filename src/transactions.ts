import { z } from 'zod'

const fields = z.object({
  title: z.string().trim().min(1, 'Informe o título.').max(80, 'Use até 80 caracteres.'),
  category: z.string().trim().min(1, 'Informe a categoria.').max(40, 'Use até 40 caracteres.'),
  type: z.enum(['deposit', 'withdraw'], { error: 'Escolha entrada ou saída.' }),
})

const cents = z.int('O valor é muito alto.')
  .positive('O valor deve ser maior que zero.')
  .max(99_999_999_999_999, 'O valor é muito alto.')

export const transactionFormSchema = fields.extend({
  amount: z.string().trim()
    .regex(/^(?:\d+([.,]\d{1,2})?|\d{1,3}(\.\d{3})+,\d{1,2})$/, 'Informe um valor válido, como 150,50.')
    .transform(value => {
      const decimal = value.includes(',') ? value.replaceAll('.', '').replace(',', '.') : value
      return Math.round(Number(decimal) * 100)
    })
    .pipe(cents),
}).transform(({ amount, ...data }) => ({ ...data, amountInCents: amount }))

const transactionSchema = fields.extend({
  id: z.string().min(1),
  amountInCents: cents,
  createdAt: z.iso.datetime(),
})

export type Transaction = z.infer<typeof transactionSchema>
export type TransactionInput = z.output<typeof transactionFormSchema>

export function getSummary(transactions: Transaction[]) {
  let deposits = 0
  let withdrawals = 0

  for (const transaction of transactions) {
    if (transaction.type === 'deposit') deposits += transaction.amountInCents
    else withdrawals += transaction.amountInCents
  }

  return { deposits, withdrawals, total: deposits - withdrawals }
}

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatMoney(amountInCents: number) {
  return currency.format(amountInCents / 100).replace('\u00a0', ' ')
}
