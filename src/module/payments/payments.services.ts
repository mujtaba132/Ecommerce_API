import stripe from "../../config/stripe.js";
import type { orderDocument } from "../order/orders.model.js";
import paymentModel, { type paymentDocument } from "./payments.model.js";


export async function initiateStripePayment(order: orderDocument, payment: paymentDocument) {

    const amountInCents = Math.round(order.totalAmount! * 100)

    try {

        const paymentIntent = await stripe.paymentIntents.create(
            {
                amount: amountInCents,
                currency: 'usd',
                automatic_payment_methods: {
                    enabled: true
                },
                metadata: {
                    orderId: order._id!.toString(),
                    paymentId: payment._id!.toString()
                },

            },
            {
                idempotencyKey: payment._id!.toString()
            }
        )


        payment.transactionId = paymentIntent.id

        return {
            paymentId: payment._id,
            transactionId: paymentIntent.id,
            clientSecret: paymentIntent.client_secret,
            amount: order.totalAmount,
            currency: 'usd',
            paymentStatus: payment.paymentStatus
        }

    } catch (e) {
        payment.paymentStatus = "failed"
        throw e
    } finally {
        await payment.save()
    }
}


export async function getPaymentWithOrderId(orderId:string) {
       
       const payments = await paymentModel
       .find({order : orderId})
       .select('-__v -order')

       const response = {
            payment_history: payments
       }
       return response
      
}


export async function verifyPaymentWithOrderId(orderId:string){
        
       const payment = await paymentModel.findOne({
         order: orderId,
         paymentStatus: "paid"
       }).select('-__v -order')

       if(!payment){
        return {
            success: false,
            message: 'Payment has not to be received'
        }
       }

       const response = {
             success: true,
             message: 'Payment has been received successfully',
             data : payment
       }

       return response
}