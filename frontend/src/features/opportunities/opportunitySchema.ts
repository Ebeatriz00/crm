import { z } from 'zod'

export const detailsSchema = z.object({
  title: z.string().trim().min(1, 'Requerido').max(150),
  amount: z
    .number({ error: 'Requerido' })
    .min(0, 'No puede ser negativo')
    .multipleOf(0.01, 'Máximo dos decimales'),
  expectedClose: z.iso.date('Fecha inválida'),
})

export const newOpportunitySchema = detailsSchema.extend({
  accountName: z.string().trim().min(1, 'Requerido').max(200),
  accountTaxId: z
    .string()
    .trim()
    .regex(/^\d{11}$/, 'El RUC debe tener 11 dígitos'),
})
