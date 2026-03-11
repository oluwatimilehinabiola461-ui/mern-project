import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            required: [true, 'Name is required'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: [true, 'Email already exists'],
        },
        age: {
            type: Number,
            required: [true, 'Age is required'],
        },
        password: {
            type: String,
            required: true,
        },
        isVerified: {
            type: Boolean,
            default: false,
        },
        lastLogin: Date,
        isMarried: Boolean, 
        verificationToken: String,
        verificationTokenExpiresAt: Date,      
    },
    {timestamps:true},
);

const UserModel = mongoose.model('User', userSchema);
export default UserModel;