import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/error.utils.js";
import { verifyAccessToken } from "../utils/jwt.utils.js";
import { sessionModel, userModel } from "../module/users/users.model.js";
import { Types } from "mongoose";
import type { USER_ROLE_TYPE } from "../types/common.types.js";

export const authenticate = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {

    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new AppError(
            401,
            'Access Token is required'
        )
    }

    const accessToken = authHeader.split(" ")[1]

    if (!accessToken) {
        throw new AppError(
            401,
            'Access Token not found in header'
        )
    }

    const payload = verifyAccessToken(accessToken)

    const { userId, sessionId } = payload

    const user = await userModel.findById(userId)

    if (!user) {
        throw new AppError(
            404,
            'No user account found'
        )
    }

    const session = await sessionModel.findOne(
        {
            _id: new Types.ObjectId(sessionId),
            expireAt: { $gt: new Date() }
        }
    )

    if (!session) {
        throw new AppError(
            401,
            'Session expired or inValid . Please login again.'
        )
    }

    req.user = user
    req.session = session

    next()

}


export const authorizeRoles = (...role : USER_ROLE_TYPE[]) => {
    return async (
        req: Request,
        resp: Response,
        next: NextFunction
    ) => {

        const { user } = req

        if (!user) {
            throw new AppError(
                404,
                'No user account found'
            )
        }

        if (!role.includes(user.role)) {
              throw new AppError(
                403,
                'You are not authorized to perform this operation'
              )
        }

        next()

    }
}