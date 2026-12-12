import type {Request,Response,NextFunction} from "express"
import { userModel } from "../../users.model.js"
import AppError from "../../../../utils/error.utils.js"
import { AuthorizationToken } from "../../../tokens/tokens.services.js"

export const validateResetPasswordToken = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {

    const header = req.headers

    if (!header) {
        return new AppError(
            404,
            'No header with request found'
        )
    }

    const authToken = header.authorization?.split(" ")[1]

    if (!authToken) {
        return new AppError(
            404,
            'No Authorization token found'
        )
    }

    const { userId } = await AuthorizationToken.verify(authToken)

    const user = await userModel.findById(userId)

    if (!user) {
        return new AppError(
            404,
            'User with that authToken not exists'
        )
    }

    req.user = user

    next()
}