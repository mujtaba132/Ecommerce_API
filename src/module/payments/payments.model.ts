import mongoose, { type HydratedDocument, type InferSchemaType } from "mongoose";

const paymentSchema = new mongoose.Schema({

    order: {
        type : mongoose.Schema.Types.ObjectId,
        required:true
    },

    amount:{
        type: Number,
        min:0
    },

    currency:{
        type: String
    },

    paymentMethod:{
         type:String,
         required: true,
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

    transactionId:{
          type: String
    },

    gateWay:{
        type:String
    },

    gatewayResponse:{
         type : Object
    },

    paidAt:{
        type: Date
    }
      
})



export type paymentType = InferSchemaType<typeof paymentSchema>

export type paymentDocument = HydratedDocument<paymentType>

const paymentModel = mongoose.model('Payment',paymentSchema,'payments')

export default paymentModel