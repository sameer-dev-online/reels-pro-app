import mongoose ,{Schema, model,models} from "mongoose";
import bcrypt from "bcryptjs";

export interface userInterface {
    id?: mongoose.Schema.Types.ObjectId,
    email: string,
    password: string,
    fullName: string,
    createdAt: Date,
    updatedAt: Date
}

const userSchema = new Schema<userInterface>({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        minLength: 8,
        maxlength: 20,
        required: true,
    },
    fullName: {
        type: String,
    }
}, {timestamps: true})

userSchema.pre("save", async function (next) {
    if(this.isModified("password")) {
        const hashedPassword = await bcrypt.hash(this.password,10);
        this.password = hashedPassword
    }
    next()
})

export const userModel = models.user || model<userInterface>("user", userSchema)