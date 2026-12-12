export interface ValidateStringType {
         feild:string,
         regex?:RegExp | undefined,
         optional?:boolean
}

export interface ValidateBoolType {
        feild: string,
        optional?: boolean
}

export interface ValidateNumberType {
        feild: string,
        min?: number,
        max?: number,
        isInteger?: boolean,
        isPositive?: boolean,
        defaultNumber?: number | undefined,
        optional?: boolean
}

export interface ValidateEnumType {
        feild: string,
        enumList: string[],
        defaultValue?: string | undefined,
        optional?: boolean
}