import type {Request,Response,NextFunction} from "express"
import { userModel, type userDocument } from "../../users.model.js"
import AppError from "../../../../utils/error.utils.js"
import bcrypt from "bcryptjs"

export const validateLoginAccount = async (
    req: Request<{}, {}, userDocument>,
    resp: Response,
    next: NextFunction
) => {

    const { email, password } = resp.locals.validated.body

    console.log(req.body)

    const user = await userModel.findOne({ email: email })

    console.log(user)

    if (!user) {
        throw new AppError(
            400,
            'User with this email not exist'
        )
    }

    const hasMatch = bcrypt.compare(
        password,
        user.password
    )

    if (!hasMatch) {
        return new AppError(
            400,
            'Password is not correct'
        )
    }

    req.user = user

    next()

}