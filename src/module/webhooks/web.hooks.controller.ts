import type { Request,Response,NextFunction} from "express"
import { stripewebhook } from "./web.hooks.services.js"

export const stripPayment = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {
    try {
        const response = await stripewebhook(req.event!, req.payment!, req.order!)
        resp.status(200).send(response)
    } catch (e) {
        console.log(e)
        next(e)
    }
}