import type { Response, Request, NextFunction } from "express"


export async function searchCategoryQuery(
    req: Request,
    resp: Response,
    next: NextFunction
) {
    let filter: Record<string, any> = {}
    let sortFilter: Record<string,any> = {}

    const { sortBy , orderBy , name} = resp.locals.validated.query
     
    if(name!==undefined)
    {filter.name = {
         $regex :  name
    }}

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