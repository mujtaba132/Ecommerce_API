import type { NextFunction, Request, Response } from "express";
import orderModel from "../order/orders.model.js";
import AppError from "../../utils/error.utils.js";
import type { gateways, initiatePaymentType } from "../../types/product_query.types.js";
import type { paymentDocument } from "./payments.model.js";
import paymentModel from "./payments.model.js";

export const validateOrderwithStatus = (gateway: gateways) => {
  return async (
    req: Request<{}, {}, initiatePaymentType>,
    resp: Response,
    next: NextFunction
  ) => {

    const { orderId } = req.body

    let payment: paymentDocument | null

    const order = await orderModel.findById(orderId)

    if (!order) {
      throw new AppError(
        404,
        'Order with given Id not found'
      )
    }

    if (!Number.isFinite(order.totalAmount)
      || order.totalAmount == null
      || order.totalAmount <= 0
    ) {
      throw new AppError(
        400,
        'Invalid order amount'
      )
    }

    if (order.paymentStatus == "paid") {
      throw new AppError(
        400,
        'Order status has already paid'
      )
    }

    payment = await paymentModel.findOne({ order: order._id!, gateWay: 'stripe' })


    if (!payment) {
      payment = await paymentModel.create({
        order: order._id!,
        amount: order.totalAmount!,
        currency: 'usd',
        gateWay: gateway,
        paymentMethod: 'card',
      })

      await orderModel.findByIdAndUpdate(
        order._id!,
        { payment: payment._id }
      )

    } else {
      if (payment.paymentStatus == 'paid') {
        throw new AppError(
          400,
          `Payment of ${payment.amount} has already been received`
        )
      }

    }

    req.order = order!
    req.payment = payment!

    next()
  }

}


export const validateOrder = async(
    req:Request<{orderId:string}>,
    resp: Response,
    next: NextFunction
) => {
   
     const order = await orderModel.findById(req.params.orderId)

     if(!order){
        throw new AppError(
            404,
            'No order found with given id'
        )
     }

     next()

}