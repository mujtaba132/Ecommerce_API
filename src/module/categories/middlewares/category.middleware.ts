import { isCategoryExist } from "./validate/isCategoryExist.js";
import { isRequestBodyEmpty } from "./validate/isRequestBodyEmpty.js";
import { searchCategoryQuery } from "./validate/queryCategory.js";


export const CategoryMiddleware = {
        isCategoryExist : isCategoryExist,
        queryCategory : searchCategoryQuery,
        isBodyEmpty : isRequestBodyEmpty
} as const