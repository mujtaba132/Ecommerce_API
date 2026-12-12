import z from "zod"
import { ALLOWED_FEILDS, ORDER_FEILDS } from "../../../utils/enum.utils.js"
import { AppValidaion } from "../../../utils/validation.utils.js"


export const validateProducts = {

    Page: AppValidaion
        .validateNumberInString({ feild: "Page", min: 1, isPositive: true, isInteger: true, defaultNumber: 1, optional: true }),

    Limit: AppValidaion
        .validateNumberInString({ feild: "Limit", min: 1, isPositive: true, isInteger: true, defaultNumber: 10, optional: true }),

    SortBy: AppValidaion
        .validateEnum({ feild: "Sort By", enumList: ALLOWED_FEILDS, optional: true }),

    OrderBy: AppValidaion
        .validateEnum({ feild: "Order By", enumList: ORDER_FEILDS, defaultValue: "asc", optional: true }),

    Search: AppValidaion
        .validateString({ feild: "search", optional: true }),

    ProductName: AppValidaion
        .validateString({ feild: "Product name" }),

    ProductDescription: AppValidaion
        .validateString({ feild: "Product description" }),

    ProductSlug: AppValidaion
        .validateString({ feild: "Product slug" }),

    ProductCategory: AppValidaion
        .validateString({ feild: "Product category", optional: true }),

    ProductCategoryId: AppValidaion
        .validateString({ feild: "Category Id", regex: /^[0-9a-fA-F]{24}$/ }),

    ProductBrandId: AppValidaion
        .validateString({ feild: "Brand Id", regex: /^[0-9a-fA-F]{24}$/ , optional: true}),

    Price: AppValidaion
        .validateNumberInString({ feild: "Product price", min: 0, isPositive: true }),

    ProductRating: AppValidaion
        .validateNumber({ feild: "Product rating", min: 0, max: 5, isPositive: true })

}

