import type { Request,Response,NextFunction } from "express"
import type Stripe from "stripe"
import AppError from "../utils/error.utils.js"
import orderModel from "../module/order/orders.model.js"
import paymentModel from "../module/payments/payments.model.js"
import stripe from "../config/stripe.js"
import { STRIPE_WEBHOOK_SECRET } from "../config/env.js"

export const validateStripe = async(
    req:Request,
    resp:Response,
    next:NextFunction
)=>{

    const signature = req.headers['stripe-signature']

    let event: Stripe.Event

    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            signature as string,
            STRIPE_WEBHOOK_SECRET        
        )
    } catch (error) {
        console.log(error)
        throw new AppError(
            400,
            'Invalid webhook signature'
        )
    }

    const intent = event.data.object as Stripe.PaymentIntent

    const payment = await paymentModel.findOne({ transactionId: 'pi_3Uepwm4A3NCXU8jj19bzbD6F'})

    if (!payment) {
        console.log('error payment not found')
        throw new AppError(
            404,
            'Payment with given id not found'
        )
    }


    const order = await orderModel.findById(payment.order)
    if (!order) {
        throw new AppError(
            404,
            'Order with that payment not found'
        )
    }

      req.order = order!
      req.payment = payment!
      req.event = event!

      next()
}