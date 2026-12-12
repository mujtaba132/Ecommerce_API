
import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/error.utils.js";
import type { ZodType } from "zod";

export const validateSchema = <T extends ZodType>(schema: T) =>
    (req: Request, res: Response, next: NextFunction) => {

        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query
        });

        if (!result.success) {
            return next(
                new AppError(
                    400,
                    "Validation of data failed",
                    result.error.issues
                )
            );
        }


        res.locals.validated = result.data
        next();
    };
