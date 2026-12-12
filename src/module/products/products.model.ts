import mongoose, { Schema, type HydratedDocument, type InferSchemaType } from "mongoose"

const productSchema = new mongoose.Schema({
     
        categoryId:{
             type : Schema.Types.ObjectId,
             ref : "Category",
             required: true
        },
        brandId:{
             type: Schema.Types.ObjectId,
             ref: "Brand",
        },
        name:{
             type : String,
             required : true,
        },
        description:{
              type:String,
              required : true
        },
        slug:{
              type:String,
              required : true
        },
        rating:{
             type:Number,
             required: true
        },
        price:{
              type:Number,
              required: true
        },
        discount_price:{
               type:Number
        },

})


export type ProductType = InferSchemaType<typeof productSchema>

export type productDocument = HydratedDocument<ProductType>

const productModel = mongoose.model<ProductType>('Product',productSchema,'products')

export default productModel