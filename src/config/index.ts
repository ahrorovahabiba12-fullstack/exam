import { config } from "dotenv";
config();

export const env = {
    PORT: Number(process.env.PORT),
    DB_URI: String(process.env.DB_URI),
    TOKEN: {
        ACCESS_KEY: String(process.env.ACCESS_TOKEN_KEY),
        ACCESS_TIME: String(process.env.ACCESS_TOKEN_TIME),
        REFRESH_KEY: String(process.env.REFRESH_TOKEN_KEY),
        REFRESH_TIME: String(process.env.REFRESH_TOKEN_TIME),
    },
    SUPERADMIN: {
        USERNAME: process.env.SUPERADMIN_USERNAME!,
        PASSWORD: process.env.SUPERADMIN_PASSWORD!,
        FIRST_NAME: process.env.SUPERADMIN_FIRST_NAME!,
        LAST_NAME: process.env.SUPERADMIN_LAST_NAME!,
        GENDER: process.env.SUPERADMIN_GENDER!,
        BIRTH_DATE: process.env.SUPERADMIN_BIRTH_DATE!,
        PHONE_NUMBER: process.env.SUPERADMIN_PHONE_NUMBER!,
    },
}