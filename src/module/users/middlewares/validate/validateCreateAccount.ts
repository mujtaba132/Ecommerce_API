import type {Request,Response,NextFunction} from "express"
import { userModel, type userDocument } from "../../users.model.js"
import AppError from "../../../../utils/error.utils.js"

export const validateRegisterAccount = async (
    req: Request<{}, {}, userDocument>,
    resp: Response,
    next: NextFunction
) => {
    const {body} = resp.locals.validated
    const user = await userModel.findOne({ email: body.email! })

    if (user) {
        throw new AppError(
            400,
            'User with this email already exist'
        )
    }

    next()

}