import type { Request, Response, NextFunction, ErrorRequestHandler } from "express"
import AppError from "../utils/error.utils.js"

export const errorMiddleWare: ErrorRequestHandler = (err, req, resp, next) => {
      let statusCode = 500
      let message = 'Internal server error occur'
      let cause: unknown = undefined

      if (err instanceof AppError) {
            statusCode = err.statusCode,
                  message = err.message,
                  cause = err.cause
      }

      const formatedCause = Array.isArray(cause) ?
            cause[0]?.message : cause

       console.log(err)     
      resp.status(statusCode).send({
            success: false,
            message: message,
            ... (formatedCause !== undefined && { cause: formatedCause })
      })


}