import { Prisma } from '@prisma/client'
import zod, { email, transform } from 'zod'

function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() 
}

export const schemaCreateBurger: zod.ZodType<Prisma.BurgerCreateInput> = zod.object({
    name: zod.string().regex(/burger/i).trim().transform((n) => capitalize(n)),
    category: zod.string().transform(c => capitalize(c)),
    price: zod.number().transform(p => Number(p.toFixed(2))),
    promotion: zod.boolean().default(false),
    quantity: zod.number(),
    description: zod.string().optional()
})

export const schemaUpdateBurger: zod.ZodType<Prisma.BurgerUpdateInput> = zod.object({
    name: zod.string().regex(/burger/i).trim().transform((n) => capitalize(n)).optional(),
    category: zod.string().transform(c => capitalize(c)).optional(),
    price: zod.number().transform(p => Number(p.toFixed(2))).optional(),
    promotion: zod.boolean().default(false),
    quantity: zod.number().optional(),
    description: zod.string().optional()
})

export const schemaCreateClient: zod.ZodType<Prisma.ClientCreateInput> = zod.object({
    name: zod.string().trim().transform((n) => capitalize(n)),
    email: zod.email().refine(
        (value) => value.endsWith("@hotmail.com") || value.endsWith("@gmail.com")
        , "só aceita emails com o domínio hotmail ou gmail."),
    age: zod.number()
})

export const schemaUpdateClient: zod.ZodType<Prisma.ClientUpdateInput> = zod.object({
    name: zod.string().trim().transform((n) => capitalize(n)).optional(),
    email: zod.email().refine(
        (value) => value.endsWith("@hotmail.com") || value.endsWith("@gmail.com")
        , "só aceita emails com o domínio hotmail ou gmail.").optional(),
    age: zod.number().optional()
})


