import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowDown, ArrowUp, X } from 'lucide-react'
import { useLayoutEffect, useRef, type ComponentProps } from 'react'
import { useController, useForm } from 'react-hook-form'

import { formatMoney, maskMoney, transactionFormSchema, type Transaction, type TransactionInput } from '../../transactions'

export type ModalState =
  | { action: 'create' }
  | { action: 'edit' | 'delete'; transaction: Transaction }

interface TransactionModalProps {
  modal: ModalState
  onClose: () => void
  onSubmit: (data: TransactionInput) => void
  onDelete: (id: string) => void
  saveError: boolean
}

const headings = {
  create: 'Nova transação',
  edit: 'Editar transação',
  delete: 'Excluir transação?',
}

export function TransactionModal({ modal, onClose, onSubmit, onDelete, saveError }: TransactionModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const editing = modal.action === 'edit' ? modal.transaction : null
  const { register, control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      title: editing?.title ?? '',
      amount: editing ? formatMoney(editing.amountInCents) : '',
      category: editing?.category ?? '',
      type: editing?.type ?? 'deposit',
    },
  })
  const { field: amount } = useController({ name: 'amount', control })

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

        {modal.action === 'delete' ? (
          <>
            <p className="text-sm leading-relaxed wrap-anywhere text-muted">
              Você vai excluir <strong className="font-medium text-ink">{modal.transaction.title}</strong> de{' '}
              {formatMoney(modal.transaction.amountInCents)}. Essa ação não pode ser desfeita.
            </p>
            <div className="mt-6 flex justify-end gap-3 text-sm font-medium">
              <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 hover:bg-page">
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => onDelete(modal.transaction.id)}
                className="h-11 rounded-lg bg-expense px-5 text-white hover:bg-rose-700"
              >
                Excluir
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 text-sm font-medium">
            <Field
              {...register('title')}
              label="Título"
              placeholder="Ex.: Salário"
              error={errors.title?.message}
            />
            <Field
              {...amount}
              label="Valor"
              inputMode="numeric"
              placeholder="R$ 0,00"
              onChange={event => {
                const { inputType } = event.nativeEvent as InputEvent
                amount.onChange(maskMoney(event.target.value, inputType))
              }}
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
        )}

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
