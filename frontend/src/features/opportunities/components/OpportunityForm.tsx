import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type FieldValues, type Path } from 'react-hook-form'
import type { z } from 'zod'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { TextField } from '../../../shared/ui/TextField'

type Field<T> = { name: Path<T>; label: string; type?: string; inputMode?: 'numeric' }

type OpportunityFormProps<T extends FieldValues> = {
  schema: z.ZodType<T, T>
  fields: Field<T>[]
  defaultValues: Partial<T>
  submitLabel: string
  pending: boolean
  error: Error | null
  onSubmit: (values: T) => void
}

export function OpportunityForm<T extends FieldValues>({
  schema,
  fields,
  defaultValues,
  submitLabel,
  pending,
  error,
  onSubmit,
}: OpportunityFormProps<T>) {
  const { register, handleSubmit, formState } = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as never,
  })

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      {fields.map((field) => (
        <TextField
          key={field.name}
          label={field.label}
          type={field.type}
          inputMode={field.inputMode}
          step={field.type === 'number' ? '0.01' : undefined}
          error={formState.errors[field.name]?.message as string | undefined}
          {...register(field.name, { valueAsNumber: field.type === 'number' })}
        />
      ))}
      {error && <Alert>{error.message}</Alert>}
      <Button type="submit" className="self-end" loading={pending}>
        {submitLabel}
      </Button>
    </form>
  )
}
