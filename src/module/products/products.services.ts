import productModel, { type ProductType } from "./products.model.js"
import { type GetDataResType, type GeneralResType, type QueryType } from "../../types/product_query.types.js"
import { product_pipeline } from "./products.agregation.js"
import { Types } from "mongoose"

export class ProductService {

    static async allProducts(query: QueryType, filter: Record<string, any>, sort: Record<string, any>): Promise<GetDataResType<ProductType>> {

        const { page = 1, limit = 6 } = query

        const [totalResults, result] = await Promise.all([
                productModel.countDocuments(filter),
                productModel.aggregate(product_pipeline(filter, sort))
                .skip((page - 1) * limit)
                .limit(limit)
        ])

        return {
            page: page,
            page_count: result.length,
            data: result,
            total_results: totalResults,
            total_pages: Math.ceil(totalResults / limit)
        }

    }


    static async getProduct(id: string) {

        const response = await productModel.aggregate(
            product_pipeline({_id: new Types.ObjectId(id)})
        )
        return response[0]

    }


    static async createProduct(product: ProductType): Promise<GeneralResType> {

        const result = await productModel.create(product)

        return {
            success: true,
            message: 'New Product has been added.',
            id: result.id
        }
    }

    static async updateProduct(id: string, product: ProductType): Promise<GeneralResType> {

        await productModel.findByIdAndUpdate(id, product)

       return {
            success: true,
            message: 'Product has been updated.',
            id: id
        }

    }


    static async deleteProduct(id: String): Promise<GeneralResType> {

        await productModel.findByIdAndDelete(id)

        return {
            success: true,
            message: 'Product has been deleted.',
            id: id.toString()
        }

    }

}

