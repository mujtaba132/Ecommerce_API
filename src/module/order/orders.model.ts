import mongoose, { Types, type HydratedDocument, type InferSchemaType } from "mongoose";

const orderItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Types.ObjectId,
        ref: "Product",
        required:true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    price: {
        type: Number,
        min: 0
    },

    subTotal: {
        type: Number,
        min:0
    }

})


const orderSchema = new mongoose.Schema({

    orderNumber: {
        type: String,
        unique: true
    },

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: {
        type: [orderItemSchema],
        required: true
    },

    totalAmount: {
        type: Number,
    },

    orderStatus: {
        type: String,
        enum: [
            'pending',
            'confirmed',
            'processing',
            'shipped',
            'delivered',
            'cancelled'
        ],
        default:"pending"
    },


    paymentStatus:{
        type:String,
         enum: [
            "pending",
            "paid",
            "cancelled",
            "failed",
            "refunded"
        ],
        default : "pending"
    },

    shippingAddress: {
        type:String,
        required:true
    }
}, 
{
    timestamps: true
})


export type orderType = InferSchemaType<typeof orderSchema>
export type orderItemType = InferSchemaType<typeof orderItemSchema>

export type orderDocument = HydratedDocument<orderType>

const orderModel = mongoose.model('Order',orderSchema,'orders')

export default orderModel