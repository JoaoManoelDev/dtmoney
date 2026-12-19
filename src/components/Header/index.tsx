import { Plus } from 'lucide-react'
import logo from '../../assets/logo.svg'

export function Header({ onNew }: { onNew: () => void }) {
  return (
    <header className="bg-linear-to-r from-[#4c24bc] to-[#6032db]">
      <div className="page-width flex items-center justify-between gap-3 pt-6 pb-28 sm:pt-10 sm:pb-32">
        <h1>
          <img className="w-32 sm:w-[173px]" src={logo} alt="dt money" />
        </h1>
        <button
          type="button"
          onClick={onNew}
          className="flex h-11 shrink-0 items-center gap-1.5 rounded-[10px] bg-white px-3 text-xs font-semibold text-brand shadow-sm hover:bg-violet-50 focus-visible:outline-white sm:h-12 sm:gap-2 sm:px-5 sm:text-[15px]"
        >
          <Plus size={20} aria-hidden="true" />
          Nova transação
        </button>
      </div>
    </header>
  )
}
