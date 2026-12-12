import { isBrandExist } from "./validate/isBrandExist.js";
import { isRequestBodyEmpty } from "./validate/isRequestBodyEmpty.js";

export const BrandMiddleware = {
        isBrandExist : isBrandExist,
        isRequestBody : isRequestBodyEmpty
} as const