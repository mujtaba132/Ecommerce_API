import mongoose, { Schema, type InferSchemaType } from "mongoose";

const inventorySchema = new mongoose.Schema({
    productId: {
        type: Schema.Types.ObjectId,
        required: true
    },
    onHand: {
        type: Number,
        default: 0,
        required: true
    },
    available: {
        type: Number,
        default: 0,
        required: true
    },
    reserved: {
        type: Number,
        default: 0,
    },
    unAvailable: {
        type: Number,
        default: 0,
        required: true
    },
    lowStockThreshold: {
        type: Number,
        default: 5
    }
},
    {
        timestamps: true
    }
)


export type InventoryType = InferSchemaType<typeof inventorySchema>

const inventoryModel = mongoose.model('Inventory', inventorySchema, 'inventories')

export default inventoryModel