import { mailtrapClient, sender } from "./email.config.js";
import { SEND_SUCCESSFUL_VERIFICATION_EMAIL, SEND_VERIFICATION_EMAIL } from "./email.template.js";

export const sendVerifyEmail = async (recipient, code) => {

    try {
        const recipients = [
            {
                email: recipient,
            }
        ];

        mailtrapClient.send({
            from: sender,
            to: recipients,
            subject: "Verify Your Email!",
            html: SEND_VERIFICATION_EMAIL.replace("{verificationToken}", code),
            category: "Email Verification",

        })

    } catch (error) {
        console.error("Error sending verification email:", error);
        throw new Error("Failed to send verification code: " + error.message);
    }
}

export const sendVerificationSuccessfulEmail = async (recipient) => {
    try {
        const recipients = [
            {
                email: recipient,
            }
        ];

        mailtrapClient.send({
            from: sender,
            to: recipients,
            subject: "email verified successfully",
            html: SEND_SUCCESSFUL_VERIFICATION_EMAIL,
            category: "successful Verification Email",

        })

    } catch (error) {
        console.error("Error sending verification email:", error);
        throw new Error("Failed to send verification code: " + error.message);
    }
}