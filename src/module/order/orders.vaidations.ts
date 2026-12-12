import {z} from "zod"


const orderItemSchema = z.object({
     product: z.string().regex(/^[0-9a-fA-F]{24}$/,'Invalid Product Id'),
     quantity: z.number().int().positive(),
})

export const orderSchema = z.object({
     orderNumber: z.string(),
     items: z.array(orderItemSchema).min(1,'At least one item is required'),
     orderStatus: z.enum(['pending','confirmed','processing','shipped','delivered','cancelled']),
     paymentStatus: z.enum(['pending','paid','failed','refunded']),
     shippingAddress: z.string()
})

export const updateStatusSchema = z.object({
     orderId: z.string().regex(/^[0-9a-fA-F]{24}$/,'Invalid Order Id'),
     orderStatus: z.enum(['pending','confirmed','processing','shipped','delivered','cancelled']),
})



