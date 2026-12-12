import { optional } from "zod";
import { AppValidaion } from "../../../utils/validation.utils.js";

export const validateBrand = {

    Page: AppValidaion
        .validateNumberInString({ feild: "Page", min: 1, isPositive: true, isInteger: true, defaultNumber: 1, optional: true }),

    Limit: AppValidaion
        .validateNumberInString({ feild: "Limit", min: 1, isPositive: true, isInteger: true, defaultNumber: 10, optional: true }),
    
    isActive: AppValidaion
        .validateBoolean({feild:"Brand Status"}),    

    BrandString: (feild:string) => AppValidaion
        .validateString({feild: feild}), 
        
    BrandURL: (feild:string) => AppValidaion
        .validateString({feild: feild,regex: /^(https?:\/\/)([\w-]+\.)+[\w-]{2,}(\/[^\s]*)?/}),     

}


