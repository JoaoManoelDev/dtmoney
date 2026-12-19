import { ArrowDown, ArrowUp, Wallet } from 'lucide-react'
import { formatMoney, getSummary, type Transaction } from '../../transactions'

export function Summary({ transactions }: { transactions: Transaction[] }) {
  const { deposits, withdrawals, total } = getSummary(transactions)
  const cards = [
    { label: 'Entradas', value: deposits, Icon: ArrowUp, iconStyle: 'bg-emerald-50 text-income' },
    { label: 'Saídas', value: withdrawals, Icon: ArrowDown, iconStyle: 'bg-rose-50 text-expense' },
    { label: 'Saldo total', value: total, Icon: Wallet, iconStyle: 'bg-white/20', highlight: true },
  ]
  const largeValues = Math.max(deposits, withdrawals) >= 10_000_000
  const valueSize = largeValues
    ? 'text-[clamp(0.875rem,8cqi,1.5rem)]'
    : 'text-[clamp(0.875rem,16cqi,1.125rem)] sm:text-2xl lg:text-[2rem]'

  return (
    <section
      aria-label="Resumo"
      className={`grid gap-3 md:grid-cols-3 md:gap-5 lg:gap-6 ${largeValues ? 'grid-cols-1' : 'grid-cols-2'}`}
    >
      {cards.map(({ label, value, Icon, iconStyle, highlight }) => (
        <div
          key={label}
          className={`@container relative overflow-hidden rounded-2xl p-4 shadow-panel sm:px-6 sm:py-5 lg:px-8 lg:py-6 ${highlight
            ? 'col-span-full bg-linear-to-r from-[#078963] to-[#0ca77e] text-white md:col-span-1'
            : 'bg-white text-muted'}`}
        >
          {highlight && <BalancePattern />}
          <div className="relative flex items-center justify-between text-sm sm:text-base">
            {label}
            <span className={`grid size-7 place-items-center rounded-full sm:size-10 ${iconStyle}`}>
              <Icon aria-hidden="true" className="size-4 sm:size-5" />
            </span>
          </div>
          <strong className={`relative mt-3 block font-semibold tracking-tight wrap-anywhere sm:mt-5 ${valueSize} ${highlight ? 'max-sm:text-xl' : 'text-ink'}`}>
            {formatMoney(value)}
          </strong>
        </div>
      ))}
    </section>
  )
}

function BalancePattern() {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 130" className="absolute right-0 bottom-0 h-full text-white/20" fill="none" stroke="currentColor">
      {Array.from({ length: 15 }, (_, index) => (
        <path key={index} d={`M ${index * 7} 140 C 76 ${80 + index * 5}, ${156 + index * 3} 163, 210 ${index * 7}`} />
      ))}
    </svg>
  )
}
