import {z} from "zod"

export const validateInitiateSchema = z.object({
       orderId: z.string().regex(/^[0-9a-fA-F]{24}$/,'Invalid order Id'),
       userId: z.string().regex(/^[0-9a-fA-F]{24}$/,'Invalid user Id'), 
})

