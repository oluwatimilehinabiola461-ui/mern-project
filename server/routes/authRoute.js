import express from "express";
import { 
    signUp, 
    login,
    verifyEmail
} from "../controllers/authController.js";

const router = express.Router();

router.route('/signup').post(signUp);
router.route('/login').post(login);
router.route('/verify-email').post(verifyEmail);

export default router;