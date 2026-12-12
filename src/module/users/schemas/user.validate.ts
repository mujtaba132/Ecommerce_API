import z from "zod"


const validateUserName = z.preprocess(
          (value) => value ?? "",
          z.string()
          .min(1,'Name is required')
          .regex(
            /^[a-zA-Z0-9_]{3,20}$/,
            'Invalid user formate')
    )

const validateEmail = z.preprocess(
            (value) => value ?? "",
            z.email('Invalid email formate')
            .min(1,'Email is required'),
         )        

const validatePassword = z.preprocess(
            (value)=> value ?? "",
             z.string()
             .min(1,'Password is required')
             .regex(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                'Invalid password formate'
            )
        )   

const validateUserRole  = z.enum(['user','admin']).optional()      


export {
    validateUserName,
    validateEmail,
    validatePassword,
    validateUserRole
}