import { Router } from "express";
import { cancelOrder, changeOrderStatus, createOrder, deliverOrder, getOrder, getOrders, placeOrder } from "./orders.controller.js";
import { validateSchema } from "../../middleWare/validate.middleware.js";
import { orderSchema, updateStatusSchema } from "./orders.vaidations.js";
import { calculatePrice, isOrderExist } from "./orders.middleware.js";
import { authorizeRoles } from "../../middleWare/auth.middleware.js";

const orderRouter = Router()

orderRouter.get(
    '/fetch/:orderId',
    isOrderExist,
    getOrder
)

orderRouter.post(
    '/create',
    validateSchema(orderSchema),
    calculatePrice,
    createOrder
)

orderRouter.put(
    '/:orderId/cancelled',
    isOrderExist,
    cancelOrder
)

orderRouter.use(authorizeRoles("Admin"))

orderRouter.get(
    '/',
    getOrders
)

orderRouter.post(
    '/updateStatus',
    validateSchema(updateStatusSchema),
    isOrderExist,
    changeOrderStatus
)

orderRouter.put(
    '/:userId/:orderId/confirmed',
     isOrderExist,
     placeOrder
)

orderRouter.put(
    '/:userId/:orderId/delivered',
    isOrderExist,
    deliverOrder
)



export default orderRouter


