import type { orderDocument, orderType } from "../module/order/orders.model.ts"
import type { otpDocument } from "../module/otp/otp.model.ts"
import type { paymentType } from "../module/payments/payments.model.ts"
import type { productDocument } from "../module/products/products.model.ts"
import type { sessionDocument, userDocument } from "../module/users/users.model.ts"

declare global{
    namespace Express{
           interface Request {
                 order?: orderDocument,
                 payment?:paymentDocument,
                 event?: Stripe.Event,
                 user?: userDocument,
                 product?: productDocument,
                 hashToken?: string,
                 session?: sessionDocument,
                 otpRecord?:otpDocument,
                 filterQuery?: Record<string, any>,
                 sortQuery?: Record<string, any>,
                 condQuery?: Record<string, any>
           }
    }
}

export {}