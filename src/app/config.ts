import dotenv from 'dotenv'



class BotConfig {
    public readonly TOKEN_BOT: string;
    constructor() {
        dotenv.config({ path: '.env' })

        const token = process.env.TOKEN_BOT;
        if (!token) {
            throw new Error("TOKEN_BOT is not defined");
        }
        this.TOKEN_BOT = token;
    }
}

export { BotConfig };