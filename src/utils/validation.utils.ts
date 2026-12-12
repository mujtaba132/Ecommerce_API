import z from 'zod'
import type { ValidateNumberType, ValidateEnumType, ValidateStringType, ValidateBoolType } from '../types/validation.interface.js'

export class AppValidaion {

    static validateString = ({
        feild,
        regex = undefined,
        optional = false
    }: ValidateStringType) => {

        const schema = z.string({
            error: (issues) => 
                    issues.input === undefined ?
                    `${feild} is required` :
                    `Invalid ${feild}`
        
        })

        if (regex !== undefined) {
            schema.regex(regex, `Invalid ${feild}`)
        }

        return optional ? schema.optional() : schema
    }

     static validateBoolean = ({
        feild,
        optional = false
    }: ValidateBoolType) => {

        const schema = z.boolean({
            error: (issues) => 
                    issues.input === undefined ?
                    `${feild} is required` :
                    issues.code == 'invalid_type'?
                    'Must be of type boolean':
                    `Invalid ${feild}`
        
        })

        return optional ? schema.optional() : schema
    }

    static validateNumber = ({
        feild,
        min = 0,
        max = Number.MAX_SAFE_INTEGER,
        isPositive = false,
        isInteger = false,
        defaultNumber = undefined,
        optional = false
    }: ValidateNumberType) => {

        let schema = z.number({
            error: (issues) => 
                issues.input === undefined ?
                    `${feild} is required` :
                    `Invalid ${feild}`
        })
            .min(min, `${feild} must be greater than ${min}`)
            .max(max, `${feild} must be less than ${max}`)

        if (isPositive) {
           schema = schema.positive(
                `${feild} must be a positive number`
            )
        }

        if (isInteger) {
           schema = schema.int(
                `${feild} must be a integer`
            )
        }

        if (defaultNumber !== undefined) {
        return optional
            ? schema.default(defaultNumber).optional()
            : schema.default(defaultNumber)
    }

        return optional ? schema.optional() : schema
    }

    static validateNumberInString = ({
        feild,
        min = 0,
        max = Number.MAX_SAFE_INTEGER,
        isPositive = false,
        isInteger = false,
        defaultNumber = undefined,
        optional = false
    }: ValidateNumberType) => {
        return z.preprocess(
            (value) => this._validateUndefinedNumber(value),
            this.validateNumber({
                feild: feild,
                min: min,
                max: max,
                isPositive: isPositive,
                isInteger: isInteger,
                defaultNumber: defaultNumber,
                optional: optional
            })
        )
    }

    static validateEnum = ({
        feild,
        enumList,
        defaultValue = undefined,
        optional = false
    }: ValidateEnumType) => {
        let schema = z.enum(enumList, {
            error: (issues) =>
                issues.input === undefined ?
                    `${feild} is required` :
                    `Invalid ${feild}`
        })

        if (defaultValue !== undefined) {
        return optional
            ? schema.default(defaultValue).optional()
            : schema.default(defaultValue)
    }

        return optional ? schema.optional() : schema
    }


    static _validateUndefinedNumber = (value: unknown) => {
        const number = Number(value)
        if (Number.isFinite(number)) {
            return number
        }
        return value
    }
}