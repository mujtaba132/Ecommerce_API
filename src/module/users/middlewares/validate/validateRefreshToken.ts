import type {Request,Response,NextFunction} from "express"
import { sessionModel, userModel, type userDocument } from "../../users.model.js"
import AppError from "../../../../utils/error.utils.js"
import { generate256Hash } from "../../../../utils/jwt.utils.js"

export const validateRefreshToken = async (
    req: Request<{}, {}, { refreshToken: string }>,
    resp: Response,
    next: NextFunction
) => {
    const { refreshToken } = resp.locals.validated.body

    const hashedToken = generate256Hash(refreshToken)

    const session = await sessionModel.findOne({
        refreshToken: hashedToken,
        expireAt: {
            $gt: new Date()
        }
    })

    if (!session) {
        throw new AppError(
            401,
            'Invalid session or revoked refreshToken. Please Login'
        )
    }

    req.hashToken = hashedToken
    req.session = session

    next()
}
