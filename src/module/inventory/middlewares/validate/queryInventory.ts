import type { Response, Request, NextFunction } from "express"
import type { QueryType } from "../../../../types/product_query.types.js"
import AppError from "../../../../utils/error.utils.js"
import categoryModel from "../../../categories/categories.model.js"


export async function searchInventoryQuery(
    req: Request<{}, {}, {}, QueryType>,
    resp: Response,
    next: NextFunction
) {
    let filter: Record<string, any> = {}
    let sortFilter: Record<string,any> = {}

    const { sortBy , orderBy , productId , minStock , maxStock } = resp.locals.validated.query
     
    if (minStock! > maxStock!) {
        throw new AppError(
            400,
            'Min stock must not greater than max stock'
        )
    }

    if (productId !== undefined) {
        filter.productId = productId
    }


    if (minStock! > 0) {
        filter.minStock = {
            $gte: minStock
        }
    }

    if (maxStock! > 0) {
        filter.price = {
            ...filter.minStock,
            $lte: maxStock
        }
    }


    if (sortBy !== undefined) {
        sortFilter = {
            [sortBy as string] : _validateSortOrder(orderBy)
        }
    }


    req.filterQuery = filter
    req.sortQuery = sortFilter

    next()
}

function _validateSortOrder(sortOrder: unknown) {

    switch (sortOrder) {
        case 'asc':
            return 1
        case 'desc':
            return -1
        default:
            return 1
    }
}