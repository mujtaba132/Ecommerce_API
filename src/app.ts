import express from 'express'
import { errorMiddleWare } from './middleWare/error.middleware.js'
import productRoutes from './module/products/products.routes.js'
import categoryRoutes from './module/categories/categories.routes.js'
import brandRoutes from './module/brands/brands.routes.js'
import inventoryRoutes from './module/inventory/inventory.routes.js'
import orderRouter from './module/order/orders.routes.js'
import paymentRoutes from './module/payments/payments.routes.js'
import hooksRoutes from './module/webhooks/web.hooks.routes.js'
import userRoutes from './module/users/users.routes.js'
import otpRoutes from './module/otp/otp.routes.js'
import { authenticate } from './middleWare/auth.middleware.js'

const app = express()

app.use('/webHooks', hooksRoutes)

app.use(express.json())

app.use(express.urlencoded())

app.use('/users', userRoutes)

app.use('/OTP', otpRoutes)

app.use(authenticate)

app.use('/products', productRoutes)

app.use('/categories', categoryRoutes)

app.use('/brands', brandRoutes)

app.use('/inventories' , inventoryRoutes)

app.use('/orders' , orderRouter)

app.use('/payments', paymentRoutes)

app.use(errorMiddleWare)

export default app