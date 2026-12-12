import { Router } from "express"
import { getPaymentByOrder, createStripePayment, verifyPayment } from "./payments.controller.js"
import { validateOrder, validateOrderwithStatus } from "./payments.middleware.js"
import { validateSchema } from "../../middleWare/validate.middleware.js"
import { validateInitiateSchema } from "./payments.validation.js"
import { authorizeRoles } from "../../middleWare/auth.middleware.js"


const paymentRoutes = Router()

paymentRoutes.post(
    '/stripe',
    validateSchema(validateInitiateSchema),
    validateOrderwithStatus("stripe"),
    createStripePayment
)

paymentRoutes.use(authorizeRoles("Admin"))

paymentRoutes.get(
    '/verify/:orderId',
     validateOrder,
     verifyPayment
)

paymentRoutes.get(
    '/history/:orderId',
     validateOrder,
     getPaymentByOrder
)


export default paymentRoutes