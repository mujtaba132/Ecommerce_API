import mongoose, { Schema, type InferSchemaType } from "mongoose";

const categorySchema = new mongoose.Schema({

     name: {
          type: String,
          required: true,
          trim: true,
     },
     slug: {
          type: String,
          required: true,
          trim: true,
     },
     description: {
          type: String,
          required: true,
          trim: true,
     },
     image: {
          type: String,
          required: true,
          trim: true,
     },
     icon: {
          type: String,
          required: true,
          trim: true,
     },
     parent: {
          type: Schema.Types.ObjectId,
          ref: "Category",
     },

     metaTitle: {
          type: String,
     },
     metaDescription: {
          type: String,
     }
}, {
     timestamps: true
})


export type CategoryType = InferSchemaType<typeof categorySchema>

const categoryModel = mongoose.model<CategoryType>('Category', categorySchema, 'categories')

export default categoryModel