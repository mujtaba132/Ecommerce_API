import { Router } from "express";

import { rotateTokens, login, logout, register, deleteAccount, resetPassword} from "./user.controllers.js";
import { validateSchema } from "../../middleWare/validate.middleware.js";
import { authenticate } from "../../middleWare/auth.middleware.js";
import { UserSchema } from "./schemas/user.schema.js";
import { UserMiddleWare } from "./middlewares/user.middleware.js";


const userRoutes = Router()

userRoutes.post(
    '/create',
    validateSchema(UserSchema.createAccount),
    UserMiddleWare.createAccount,
    register
)

userRoutes.post(
    '/login',
     validateSchema(UserSchema.loginAccount),
     UserMiddleWare.loginAccount,
     login
)


userRoutes.post(
    '/refreshTokens',
    UserMiddleWare.refreshTokens,
    rotateTokens
)

userRoutes.patch(
    '/resetPassword',
    validateSchema(UserSchema.passwordReset),
    UserMiddleWare.resetPassword,
    resetPassword
)

userRoutes.delete(
    '/logout',
    authenticate,
    logout 
)

userRoutes.delete(
    '/deleteAccount',
    authenticate,
    deleteAccount
)

export default userRoutes