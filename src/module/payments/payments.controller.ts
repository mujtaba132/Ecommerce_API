import type { NextFunction, Request, Response } from "express";
import { getPaymentWithOrderId, initiateStripePayment, verifyPaymentWithOrderId } from "./payments.services.js";


export const createStripePayment = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {
    try {
        const response = await initiateStripePayment(req.order!,req.payment!,)
        resp.status(200).send(response)
    } catch (e) {
        console.log(e)
        next(e)
    }
}

export const getPaymentByOrder = async (
    req: Request<{orderId:string}>,
    resp: Response,
    next: NextFunction
) => {
    try {
        const response = await getPaymentWithOrderId(req.params.orderId)
        resp.status(200).send(response)
    } catch (e) {
        console.log(e)
        next(e)
    }
}


export const verifyPayment = async(
   req: Request<{orderId:string}>,
   resp: Response,
   next: NextFunction
) => {
     try {
        const response = await verifyPaymentWithOrderId(req.params.orderId)
        resp.status(200).send(response)
    } catch (e) {
        console.log(e)
        next(e)
    }
}