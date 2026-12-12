import type { Response, Request, NextFunction } from "express"
import type { QueryType } from "../../../../types/product_query.types.js"
import AppError from "../../../../utils/error.utils.js"
import categoryModel from "../../../categories/categories.model.js"


export async function searchProductQuery(
    req: Request<{}, {}, {}, QueryType>,
    resp: Response,
    next: NextFunction
) {
    let filter: Record<string, any> = {}
    let sortFilter: Record<string,any> = {}

    const { minPrice, maxPrice, category, search, orderBy, sortBy } = resp.locals.validated.query
     
    if (minPrice! > maxPrice!) {
        throw new AppError(
            400,
            'Min price must not greater than max price'
        )
    }

    if (category !== undefined) {
        let categoryData = await categoryModel.findOne({
            name: {
                $regex: category,
                $options: 'i'
            }
        })

        if (!categoryData) {
            throw new AppError(400, 'Category not found')
        }

        filter.categoryId = categoryData._id
    }


    if (minPrice! > 0) {
        filter.price = {
            $gte: minPrice
        }
    }

    if (maxPrice! > 0) {
        filter.price = {
            ...filter.price,
            $lte: maxPrice
        }
    }

    if (search !== undefined) {
        filter.name = {
            $regex: search,
            $options: 'i'
        }
    }


    if (sortBy !== undefined) {
        sortFilter = {
            [sortBy as string] : _validateSortOrder(orderBy)
        }
    }

    console.log(minPrice,maxPrice)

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