import { Router } from "express";
import { addBrand, deleteBrand, getAllBrands, updateBrand,getBrandById } from "./brands.controller.js";
import { validateSchema } from "../../middleWare/validate.middleware.js";
import { BrandSchema } from "./schema/brand.schema.js";
import { BrandMiddleware } from "./middleware/brand.middleware.js";
import { authorizeRoles } from "../../middleWare/auth.middleware.js";

const brandRoutes = Router()

brandRoutes.get(
    '/',
    validateSchema(BrandSchema.allBrands),
    getAllBrands
)

brandRoutes.get(
    '/fetch/:id',
    BrandMiddleware.isBrandExist,
    getBrandById
)

brandRoutes.use(authorizeRoles("Admin"))

brandRoutes.post(
    '/create',
    validateSchema(BrandSchema.createBrand),
    addBrand
)

brandRoutes.patch(
    '/update/:id',
    BrandMiddleware.isBrandExist,
    BrandMiddleware.isRequestBody,
    validateSchema(BrandSchema.updateBrand),
     updateBrand
)

brandRoutes.delete(
    '/delete/:id',
    BrandMiddleware.isBrandExist,
    deleteBrand
)

export default brandRoutes