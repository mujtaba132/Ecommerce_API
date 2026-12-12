import type Stripe from "stripe";
import type { paymentDocument } from "../payments/payments.model.js";
import type { orderDocument } from "../order/orders.model.js";
import AppError from "../../utils/error.utils.js";

export async function stripewebhook(event: Stripe.Event, payment: paymentDocument, order: orderDocument) {

    try {

        switch (event.type) {
            case 'payment_intent.succeeded': {

                if (payment.paymentStatus == 'paid') {
                    break;
                }

                payment.paymentStatus = "paid"
                payment.paidAt = new Date()
                order.orderStatus = "confirmed"
                order.paymentStatus = "paid"

                return {
                    success: true,
                    message: 'Payment received successfully'
                }
            }
            case 'payment_intent.payment_failed': {
                payment.paymentStatus = "failed",
                order.paymentStatus = "failed"

                return {
                    success: false,
                    message: 'Payment receiving failed'
                }
            }

            case 'payment_intent.canceled': {
                payment.paymentStatus = "cancelled"
                order.paymentStatus = "cancelled"

                return {
                    success: false,
                    message: 'Payment receiving cancelled'
                }
            }

            case 'charge.refunded': {
                const charge = event.data.object
                const paidAmount = charge.amount
                const refundedAmount = charge.refunded

                payment.paymentStatus = "refunded"
                order.orderStatus = "cancelled"
                order.paymentStatus = "cancelled"

                return {
                    success: true,
                    paidAmount: paidAmount,
                    currency: charge.currency,
                    refundedAmount: refundedAmount,
                    message: `Amount of ${refundedAmount} refunded successfully`
                }

            }

        }

    } catch (error) {
        console.log(error)
        throw new AppError(
            500,
            'Payment processing failed'
        )
    } finally {
            await order.save()
            await payment.save()
    }


}