import mongoose, { Types, type HydratedDocument, type InferSchemaType } from "mongoose";

const tokenSchema = new mongoose.Schema({
    userId: {
        type: Types.ObjectId,
        required: true
    },
    tokenHash: {
        type: String,
        required: true
    },
    purpose: {
        type: String,
        enum: [
            "EMAIL_VERIFICATION",
            "PASSWORD_RESET"
        ],
        required: true
    },
    expiresAt: {
        type: Date,
        required: true
    },
},
    {
        timestamps: true
    }
)

tokenSchema.index(
    {expiresAt: 1},
    {expireAfterSeconds: 0}
)

export const tokenModel = mongoose.model("token", tokenSchema, 'tokens')

export type tokenType = InferSchemaType<typeof tokenSchema>

export type tokenDocument = HydratedDocument<tokenType>

