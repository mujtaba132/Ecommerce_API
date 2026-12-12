import mongoose, { Types , type InferSchemaType, type HydratedDocument} from "mongoose"

const otpSchema = new mongoose.Schema({
    userId: {
        type: Types.ObjectId,
        required: true
    },
    otpHash: {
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
    attempts: {
        type: Number,
        min: 0,
        default: 0
    }
},
    {
        timestamps: true
    }
)

otpSchema.index(
    {expiresAt: 1},
    {expireAfterSeconds: 0}
)

export const otpModel = mongoose.model("OTP", otpSchema, 'otps')

export type otpType = InferSchemaType<typeof otpSchema>

export type otpDocument = HydratedDocument<otpType>

