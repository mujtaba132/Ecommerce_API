import { isBodyEmpty } from "./validate/isBodyEmpty.js";
import { isProductExist } from "./validate/isProductExist.js";
import { searchProductQuery } from "./validate/queryProducts.js";

export const ProductMiddleware = {
     isProductExist,
     productQuery : searchProductQuery,
     isProductEmpty : isBodyEmpty
} as const