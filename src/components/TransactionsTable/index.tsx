import { ArrowDownLeft, ArrowUpRight, ListMinus, Pencil, Trash2 } from 'lucide-react'
import { formatMoney, type Transaction } from '../../transactions'

interface TransactionsTableProps {
  transactions: Transaction[]
  onEdit: (transaction: Transaction) => void
  onDelete: (transaction: Transaction) => void
}

const dateFormat = new Intl.DateTimeFormat('pt-BR')

export function TransactionsTable({ transactions, onEdit, onDelete }: TransactionsTableProps) {
  return (
    <section className="mt-8 sm:mt-12" aria-labelledby="transactions-heading">
      <div className="mb-4 flex items-center gap-3 sm:mb-5">
        <h2 id="transactions-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
          Transações
        </h2>
        <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-sm font-medium text-brand">
          {transactions.length}
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-4 py-12 text-center text-muted shadow-panel">
          <ListMinus size={32} aria-hidden="true" />
          <p>Nenhuma transação cadastrada.</p>
        </div>
      ) : (
        <table
          aria-labelledby="transactions-heading"
          className="block w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-2xl bg-white text-sm shadow-panel md:table lg:text-[15px]"
        >
          <thead className="hidden text-left text-sm text-muted md:table-header-group">
            <tr className="[&>th]:py-4 [&>th]:font-medium">
              <th scope="col" className="w-[32%] pl-6 lg:w-[34%] lg:pl-8">Título</th>
              <th scope="col" className="w-[23%] lg:w-[21%]">Valor</th>
              <th scope="col" className="w-[17%]">Categoria</th>
              <th scope="col" className="w-[15%]">Data</th>
              <th scope="col" className="pr-6 text-right lg:pr-8">Ações</th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {transactions.map(transaction => {
              const { id, title, category, amountInCents, createdAt, type } = transaction
              const isDeposit = type === 'deposit'
              const Arrow = isDeposit ? ArrowUpRight : ArrowDownLeft

              return (
                <tr
                  key={id}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 border-line p-4 wrap-anywhere not-first:border-t md:table-row md:[&>td]:border-t md:[&>td]:border-line md:[&>td]:py-5 md:[&>td]:not-last:pr-3"
                >
                  <td className="md:pl-6 lg:pl-8">
                    <div className="flex items-center gap-3 font-medium">
                      <span className={`hidden size-9 shrink-0 place-items-center rounded-xl md:grid ${isDeposit ? 'bg-emerald-50 text-income' : 'bg-rose-50 text-expense'}`}>
                        <Arrow size={20} aria-hidden="true" />
                      </span>
                      {title}
                    </div>
                  </td>
                  <td className={`col-start-1 row-start-2 font-medium ${amountInCents < 10_000_000 ? 'text-base' : 'text-sm'} ${isDeposit ? 'text-income' : 'text-expense'}`}>
                    {isDeposit ? '+' : '−'}&nbsp;{formatMoney(amountInCents)}
                  </td>
                  <td className="mt-2">
                    <span className="inline-block rounded-full bg-page px-3 py-1 text-xs font-medium text-muted lg:text-[13px]">
                      {category}
                    </span>
                  </td>
                  <td className="mt-2 text-right text-xs text-muted md:text-left md:text-sm lg:text-[15px]">
                    <time dateTime={createdAt}>{dateFormat.format(new Date(createdAt))}</time>
                  </td>
                  <td className="col-start-2 row-span-2 row-start-1 md:pr-4 lg:pr-6">
                    <div className="flex justify-end gap-1 text-muted">
                      <button
                        type="button"
                        onClick={() => onEdit(transaction)}
                        aria-label={`Editar ${title}`}
                        title="Editar"
                        className="grid size-10 place-items-center rounded-lg hover:bg-violet-50 hover:text-brand md:size-9"
                      >
                        <Pencil size={18} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(transaction)}
                        aria-label={`Excluir ${title}`}
                        title="Excluir"
                        className="grid size-10 place-items-center rounded-lg hover:bg-rose-50 hover:text-expense md:size-9"
                      >
                        <Trash2 size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </section>
  )
}
