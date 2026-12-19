import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getSummary, loadTransactions, transactionFormSchema } from '../src/transactions.ts'

const input = { title: ' Salário ', category: ' Trabalho ', type: 'deposit', amount: '1.200,50' }

test('aceita valores em reais e retorna centavos inteiros e textos sem espaços nas pontas', () => {
  assert.deepEqual(transactionFormSchema.parse(input), {
    title: 'Salário',
    category: 'Trabalho',
    type: 'deposit',
    amountInCents: 120050,
  })
  for (const [amount, cents] of Object.entries({ '0,01': 1, '0.29': 29, '1,5': 150, '10': 1000 })) {
    assert.equal(transactionFormSchema.parse({ ...input, amount }).amountInCents, cents)
  }
})

test('rejeita título e categoria em branco e tipos desconhecidos', () => {
  for (const invalid of [{ title: ' ' }, { category: '' }, { type: 'other' }]) {
    assert.equal(transactionFormSchema.safeParse({ ...input, ...invalid }).success, false)
  }
})

test('rejeita valores não positivos, malformados, muito altos ou com frações de centavo', () => {
  for (const amount of ['', '0', '0,00', '-10', '2,006', '1.005', '1.2,34', '1e4', '9'.repeat(20)]) {
    assert.equal(transactionFormSchema.safeParse({ ...input, amount }).success, false, amount)
  }
})

test('soma entradas, desconta saídas e admite saldo negativo', () => {
  const deposit = { ...transactionFormSchema.parse(input), id: '1', createdAt: new Date().toISOString() }
  const withdrawal = { ...deposit, id: '2', type: 'withdraw' as const, amountInCents: 120051 }
  assert.deepEqual(getSummary([deposit, withdrawal]), { deposits: 120050, withdrawals: 120051, total: -1 })
  assert.deepEqual(getSummary([]), { deposits: 0, withdrawals: 0, total: 0 })
})

test('mostra exemplos apenas no primeiro acesso e reconhece dados inválidos', () => {
  let stored: string | null = null
  Object.defineProperty(globalThis, 'localStorage', { value: { getItem: () => stored } })
  const examples = loadTransactions()
  assert.equal(examples?.length, 2)
  stored = JSON.stringify(examples)
  assert.deepEqual(loadTransactions(), examples)
  stored = '[]'
  assert.deepEqual(loadTransactions(), [])
  stored = '[{}]'
  assert.equal(loadTransactions(), null)
  stored = 'inválido'
  assert.equal(loadTransactions(), null)
})
