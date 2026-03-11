import UserModel from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
import { sendVerificationSuccessfulEmail, sendVerifyEmail } from './../mailTrap/emails.js';

export const signUp = async (req, res) => {
    const { name, email, age, password, ...rest } = req.body;
    try {
        if (!name || !email || !age || !password) {
            throw new Error("All fields are required");
        }

    const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                status: "failed",
                message: "User already exists",
        });
    }
    const hashedPassword = await bcryptjs.hash(password, 12);
    const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();
    const lastLogin = new Date ().toISOString();
    const savedUser = new UserModel({
        name,
        email,
        age,
        password: hashedPassword,
        ...rest,
        lastLogin: lastLogin,
        verificationToken: verificationToken,
        verificationTokenExpiresAt: Date.now() + 1 * 24 * 60 * 60 * 1000, // 1 day
    });

        await savedUser.save();

    // generate JWT and set cookie
    generateTokenAndSetCookie(res, savedUser._id);

    sendVerifyEmail(savedUser.email, savedUser.verificationToken);

    const userResponse = savedUser.toObject();
            // delete sensitive fields
    delete userResponse.password;
    delete userResponse._id;
    delete userResponse.verificationToken;
    delete userResponse.verificationTokenExpiresAt;


    return res.status(201).json({
        status: "success",
        message: "User created successfully",
        data: {
            user: userResponse,
    },
    });
} catch (error) {
    return res.status(500).json({
        status: "failed",
        message: error.message,
    });
}
};


export const verifyEmail = async (req, res) => {
    const {  code } = req.body;
    try {
        const user = await UserModel.findOne({ 
            verificationToken: code,
            verificationTokenExpiresAt: { $gt : Date.now() },
        });

        // if verification code is doesn't match or expired
        if (!user) {
            return res.status(400).json({
                status: "failed",
                success: false,
                message: "Invalid or expired verification code",
            });
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpiresAt = undefined;
        await user.save();
        
        await sendVerificationSuccessfulEmail(user.email);
        res.status(200).json({
            status: "success",
            success: true,
            message: "Email verified successfully",
        })
    } catch (error) {
        return res.status(500).json({
            status: "failed",
            success: false,
            message: error.message,
        });
    }
}


export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
        throw new Error("User not found");
        }
        const isMatched = await bcrypt.compare(password, user.password);
        if (!isMatched) {
        return res.status(400).json({
            status: "failed",
            message: "Incorrect Email or Password",
        });
        }
        // JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
        });
        return res.status(200).json({
        status: "success",
        message: "User logged in successfully",
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
    });
} catch (error) {
    return res.status(500).json({
        status: "fail",
        message: error.message,
    });
}
};
