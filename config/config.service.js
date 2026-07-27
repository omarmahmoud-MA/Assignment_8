import dotenv from "dotenv";

dotenv.config({
    path: `./config/.env.${process.env.NODE_ENV}`
});

export const {
    PORT,
    DB_URL,
    NODE_ENV,
    SALT_ROUND,
    SECRET_KEY,
    TOKEN_SIGNATURE
} = process.env;