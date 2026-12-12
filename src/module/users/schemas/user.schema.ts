import z from "zod"
import { validateEmail, validatePassword, validateUserName, validateUserRole } from "./user.validate.js"


export class UserSchema {

    static createAccount = z.object({
        body: z.object({
            name: validateUserName,
            email: validateEmail,
            role: validateUserRole,
            password: validatePassword,
        })
    })

    static loginAccount = z.object({
        body: z.object({
            email: validateEmail,
            password: validatePassword
        })
    })

    static passwordReset = z.object({
        body: z.object({
            newPassword: validatePassword
        })
    })

}
