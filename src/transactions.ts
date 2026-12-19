import { z } from 'zod'

export const storageKey = 'dtmoney:transactions'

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
    .overwrite(value => value.replace(/^R\$\s*/, ''))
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

const examples: Transaction[] = [
  {
    id: '1',
    title: 'Freelancer de website',
    type: 'deposit',
    category: 'Dev',
    amountInCents: 600000,
    createdAt: '2022-02-01T12:00:00.000Z',
  },
  {
    id: '2',
    title: 'Aluguel',
    type: 'withdraw',
    category: 'Casa',
    amountInCents: 100000,
    createdAt: '2022-02-05T12:00:00.000Z',
  },
]

export function loadTransactions() {
  try {
    const stored = localStorage.getItem(storageKey)
    return stored === null ? examples : transactionSchema.array().parse(JSON.parse(stored))
  } catch {
    return null
  }
}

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

export function maskMoney(value: string, inputType = '') {
  const digits = value.replace(/\D/g, '')
  if (!digits || (inputType.startsWith('delete') && Number(digits) === 0)) return ''

  const singleDecimal = inputType === 'insertFromPaste' && /[.,]\d$/.test(value.trim())
  return formatMoney(Number(singleDecimal ? digits + '0' : digits))
}
