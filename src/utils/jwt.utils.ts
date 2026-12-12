import jwt from "jsonwebtoken"
import { JWT_SECRET, JWT_EXPIRES_IN, JWT_REFRESH_EXPIRES_IN, JWT_REFRESH_SECRET } from "../config/env.js"
import AppError from "./error.utils.js"
import crypto from "crypto"

export const generateToken = (userId: string,sessionId:string): string => {

    return jwt.sign(
        {
            userId: userId,
            sessionId: sessionId
        },
        JWT_SECRET,
        {
            expiresIn: JWT_EXPIRES_IN
        }
    )
}

export const generateRefreshToken = (userId: string): string => {
    return jwt.sign(
        {
            name: userId,
        },
        JWT_REFRESH_SECRET,
        {
            expiresIn: JWT_REFRESH_EXPIRES_IN
        }
    )
}

export const verifyAccessToken = (token:string)=>{
    try{

        return jwt.verify(
         token,
         JWT_SECRET
         ) as jwt.JwtPayload

    }catch(e){
        if(e instanceof jwt.TokenExpiredError){
            throw new AppError(
                401,
                'Access Token has been expired'
            )
        }

        throw new AppError(
            401,
            'Access token is not valid'
        )
    }
}


export const refreshAccessToken = (refreshToken: string,sessionId:string) => {

    try {
        const decodedData = jwt.verify(
            refreshToken,
            JWT_REFRESH_SECRET,
        ) as jwt.JwtPayload

        const newRefreshToken = generateRefreshToken(decodedData.userId)


        const newAccessToken = generateToken(decodedData.userId, sessionId)

        return {newAccessToken, newRefreshToken}
    } catch (e) {

        if (e instanceof jwt.TokenExpiredError) {
            throw new AppError(
                401,
                'Refresh token has also expired. Login again.',

            )
        }

        throw new AppError(
            401,
            'Invalid refresh token.'
        )
    }
}


export const generate256Hash = (token: string) => {
    return crypto
        .createHash('sha256')
        .update(token)
        .digest('hex')
}