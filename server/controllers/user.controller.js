import UserModel from "../models/user.model.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await UserModel.find();
        if (users.length <= 0) {
            return res.status(404).json({
                status: 'fail',
                message: "users not found",
            });
        }
        res.status(200).json({
            status: 'success',
            count: users.length,
            data: {
                users,
            }
        });

    }catch (error) {
        res.status(500).json({
            status: 'error',
            message: "Internal Server Error",
        });
    }
}

export const createUser = async (req, res) => {
    try {
        const userData = new UserModel(req.body);
        const { email } = userData;
        const existingUser = await UserModel.findOne({email});

        if (existingUser) {
            return res.status(400).json({
                status: 'fail',
                message: "Email already exists",
            });
        }
        const savedUser = await userData.save();
        res.status(200).json({
            status: 'success',
            data: {
                user: savedUser,
            }
        });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({
            status: 'error',
            message: "Internal Server Error",
        });
    }
}