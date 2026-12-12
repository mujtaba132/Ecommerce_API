import { CATEGORY_FEILDS, ORDER_FEILDS } from "../../../utils/enum.utils.js";
import { AppValidaion } from "../../../utils/validation.utils.js";

export const validateCategory = {

    Page: AppValidaion
        .validateNumberInString({ feild: "Page", min: 1, isPositive: true, isInteger: true, defaultNumber: 1, optional: true }),

    Limit: AppValidaion
        .validateNumberInString({ feild: "Limit", min: 1, isPositive: true, isInteger: true, defaultNumber: 10, optional: true }),

    SortBy: AppValidaion
        .validateEnum({ feild: "Sort By", enumList: CATEGORY_FEILDS, optional: true }),

    OrderBy: AppValidaion
        .validateEnum({ feild: "Order By", enumList: ORDER_FEILDS, defaultValue: "asc", optional: true }),

    CategoryString: (feild:string) => AppValidaion
        .validateString({feild: feild}), 
        
    CategoryURL: (feild:string) => AppValidaion
        .validateString({feild: feild,regex: /^(https?:\/\/)([\w-]+\.)+[\w-]{2,}(\/[^\s]*)?/}),     

    MongoId:(feild:string) => AppValidaion
        .validateString({ feild: feild, regex: /^[0-9a-fA-F]{24}$/}),
   

}


