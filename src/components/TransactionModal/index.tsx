import { ArrowDown, ArrowUp, X } from 'lucide-react'
import { useLayoutEffect, useRef, type ComponentProps } from 'react'

import { type TransactionInput } from '../../transactions'

interface TransactionModalProps {
  onClose: () => void
  onSubmit: (data: TransactionInput) => void
}

export function TransactionModal({ onClose, onSubmit }: TransactionModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white text-ink shadow-xl backdrop:bg-slate-950/45"
    >
      <div className="p-5 sm:p-8">
        <h2 id="modal-title" className="mb-6 pr-8 text-xl font-semibold tracking-tight sm:text-2xl">
          Nova transação
        </h2>

        <form className="space-y-4 text-sm font-medium" onSubmit={event => {
          event.preventDefault()
          const fields = new FormData(event.currentTarget)
          onSubmit({
            title: String(fields.get('title')),
            category: String(fields.get('category')),
            amount: Number(fields.get('amount')),
            type: String(fields.get('type')),
          })
        }}>
          <Field
            name="title"
            label="Título"
            placeholder="Ex.: Salário"
          />
          <Field
            name="amount"
            label="Valor (R$)"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0,00"
          />

          <fieldset>
            <legend className="sr-only">Tipo de transação</legend>
            <div className="grid grid-cols-2 gap-3">
              <label className="cursor-pointer">
                <input name="type" className="peer sr-only" type="radio" value="deposit" defaultChecked />
                <span className="type-option peer-checked:border-income peer-checked:bg-emerald-50">
                  <ArrowUp size={18} className="text-income" aria-hidden="true" /> Entrada
                </span>
              </label>
              <label className="cursor-pointer">
                <input name="type" className="peer sr-only" type="radio" value="withdraw" />
                <span className="type-option peer-checked:border-expense peer-checked:bg-rose-50">
                  <ArrowDown size={18} className="text-expense" aria-hidden="true" /> Saída
                </span>
              </label>
            </div>
          </fieldset>

          <Field
            name="category"
            label="Categoria"
            placeholder="Ex.: Trabalho"
          />
          <button type="submit" className="mt-2 h-12 w-full rounded-lg bg-brand text-base text-white hover:bg-violet-800">
            Cadastrar
          </button>
        </form>

        <button
          type="button"
          aria-label="Fechar"
          onClick={onClose}
          className="absolute top-4 right-4 grid size-9 place-items-center rounded-lg text-muted hover:bg-page hover:text-ink sm:top-7 sm:right-7"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
    </dialog>
  )
}

interface FieldProps extends ComponentProps<'input'> {
  label: string
}

function Field({ label, ...input }: FieldProps) {

  return (
    <div>
      <label htmlFor={input.name}>{label}</label>
      <input
        {...input}
        id={input.name}
        className="field"
        required
      />
    </div>
  )
}
