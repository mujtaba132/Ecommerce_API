import { Schema, Types, type ClientSession } from "mongoose";
import type { GeneralResType, QueryType } from "../../types/product_query.types.js";
import inventoryModel, { type InventoryType } from "./inventory.model.js";
import AppError from "../../utils/error.utils.js";


export class InventoryService {

    static async all(query: QueryType, filter: Record<string, any>, sort: Record<string, any>) {

        const { page = 1, limit = 6 } = query

        const [total_results, results] = await Promise.all([
            inventoryModel.countDocuments(filter),
            inventoryModel
                .find(filter)
                .sort(sort)
                .select('-__v -productId -createdAt -updatedAt')
                .skip((page - 1) * limit)
                .limit(limit)
        ])

        return {
            page: page,
            page_count: results.length,
            data: results,
            total_results: total_results,
            total_pages: Math.ceil(total_results / limit)
        }

    }


    static async get(id: string) {

        const result = await inventoryModel.findById(id).select('-_id -__v')
        return result

    }


    static async _validateResult(productId: string) {

        const inventory = await inventoryModel.findOne({
            productId : productId
        })
       
        if (!inventory) {
            throw new AppError(
            404,
            'Inventory not found'
            )
        }

        throw new AppError(
            400,
            'Insuffcient Stock'
        )

    }


    static async adjust(productId: string, filter: Record<string, any>, condition: Record<string, any>, session?: ClientSession) {

        console.log(productId)
        const result = await inventoryModel.findOneAndUpdate(
                {
                    productId: new Types.ObjectId(productId),
                    ...condition
                },
                filter,
                {
                    afterDocument: "after",
                    session: session!
                },
            )

            console.log(result)
            if (!result) {
                await this._validateResult(productId)
            }
            
            return{
                success: true,
                message: `Inventory has been updated`,
            }

    }


    static async create(inventory: InventoryType): Promise<GeneralResType> {

        const result = await inventoryModel.create(inventory)
        
        return {
                success: false,
                message: 'New inventory has been created.',
                id: result._id?.toString()
            }

    }


    static async allLowStock() {

        const result = await inventoryModel.find(
            { $lte: ["$available", "$lowStockThreshold"] }
        )

        return result
    }


    static async delete(id:string): Promise<GeneralResType> {

        const result = await inventoryModel.findByIdAndDelete(id)

        if(!result){
             return {
                success: false,
                message : "Inventory deletion failed"
             }
        }

        return {
                success: true,
                message: 'Inventory has been deleted.',
                id: result._id?.toString()
            }

    }
}


