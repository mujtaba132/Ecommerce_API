import { type Request, type NextFunction, type Response } from "express"
import orderModel, { type orderType } from "./orders.model.js"
import AppError from "../../utils/error.utils.js"
import productModel, { type ProductType } from "../products/products.model.js"

export const isOrderExist = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {

    const { orderId } = req.params

    const order = await orderModel.findById(orderId)

    if (!order) {
        throw new AppError(
            404,
            'No Order with mentioned Id Available'
        )
    }

    req.order = order

    next()
}


export const calculatePrice = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {

    console.log("hyy")
    const order = req.body

    console.log(order)

    for (let item of order.items) {
        const product = await productModel.findById(item.product)
        
        if(!product){
            throw new AppError(
                400,
                `Product with Id : ${item.product} not available`
            )
        }

        item.price = product.price
        item.subTotal = product.price * item.quantity
    }

    console.log(order)

    req.order = order

    next()
}