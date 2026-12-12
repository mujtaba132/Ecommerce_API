import { validateRegisterAccount } from "./validate/validateCreateAccount.js";
import { validateLoginAccount } from "./validate/validateLoginAccount.js";
import { validateRefreshToken } from "./validate/validateRefreshToken.js";
import { validateResetPasswordToken } from "./validate/validateResetPassword.js";

export const UserMiddleWare = {
       
       createAccount : validateRegisterAccount,
      
       loginAccount : validateLoginAccount,

       resetPassword : validateResetPasswordToken,

       refreshTokens : validateRefreshToken

} as const