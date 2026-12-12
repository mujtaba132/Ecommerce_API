import mongoose, { type InferSchemaType } from "mongoose";

const brandSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    logo: {
        type: String
    },
    website: {
        type: String,
    },
    country: {
        type: String
    },
    isActive: {
        type: Boolean
    },
},
    {
        timestamps: true
    }
)



export type BrandType = InferSchemaType<typeof brandSchema>


const brandModel = mongoose.model('Brand',brandSchema,'Brands')


export default brandModel