import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowDown, ArrowUp, X } from 'lucide-react'
import { useLayoutEffect, useRef, type ComponentProps } from 'react'
import { useForm } from 'react-hook-form'

import { transactionFormSchema, type Transaction, type TransactionInput } from '../../transactions'

export type ModalState =
  | { action: 'create' }
  | { action: 'edit'; transaction: Transaction }

interface TransactionModalProps {
  modal: ModalState
  onClose: () => void
  onSubmit: (data: TransactionInput) => void
  saveError: boolean
}

const headings = {
  create: 'Nova transação',
  edit: 'Editar transação',
}

export function TransactionModal({ modal, onClose, onSubmit, saveError }: TransactionModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const editing = modal.action === 'edit' ? modal.transaction : null
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      title: editing?.title ?? '',
      amount: editing ? (editing.amountInCents / 100).toFixed(2).replace('.', ',') : '',
      category: editing?.category ?? '',
      type: editing?.type ?? 'deposit',
    },
  })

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
          {headings[modal.action]}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 text-sm font-medium">
          <Field
            {...register('title')}
            label="Título"
            placeholder="Ex.: Salário"
            error={errors.title?.message}
          />
          <Field
            {...register('amount')}
            label="Valor (R$)"
            inputMode="decimal"
            placeholder="0,00"
            error={errors.amount?.message}
          />

          <fieldset>
            <legend className="sr-only">Tipo de transação</legend>
            <div className="grid grid-cols-2 gap-3">
              <label className="cursor-pointer">
                <input {...register('type')} className="peer sr-only" type="radio" value="deposit" />
                <span className="type-option peer-checked:border-income peer-checked:bg-emerald-50">
                  <ArrowUp size={18} className="text-income" aria-hidden="true" /> Entrada
                </span>
              </label>
              <label className="cursor-pointer">
                <input {...register('type')} className="peer sr-only" type="radio" value="withdraw" />
                <span className="type-option peer-checked:border-expense peer-checked:bg-rose-50">
                  <ArrowDown size={18} className="text-expense" aria-hidden="true" /> Saída
                </span>
              </label>
            </div>
            {errors.type && <span role="alert" className="field-error">{errors.type.message}</span>}
          </fieldset>

          <Field
            {...register('category')}
            label="Categoria"
            placeholder="Ex.: Trabalho"
            error={errors.category?.message}
          />
          <button type="submit" className="mt-2 h-12 w-full rounded-lg bg-brand text-base text-white hover:bg-violet-800">
            {editing ? 'Salvar alterações' : 'Cadastrar'}
          </button>
        </form>

        {saveError && (
          <p role="alert" className="mt-4 text-sm text-expense">
            Não foi possível salvar. Verifique se o navegador permite armazenar dados e tente novamente.
          </p>
        )}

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
  error?: string
}

function Field({ label, error, ...input }: FieldProps) {
  const errorId = input.name + '-error'

  return (
    <div>
      <label htmlFor={input.name}>{label}</label>
      <input
        {...input}
        id={input.name}
        className="field"
        required
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <p id={errorId} role="alert" className="field-error">{error}</p>}
    </div>
  )
}
