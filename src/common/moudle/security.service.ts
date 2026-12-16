
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import crypto from "node:crypto";
import bcrypt from "bcrypt";

@Injectable()
export class SecuritySerivce {
    private IV_LENGTH!: number;
    private ENC_KEY!: string;

    constructor(private configService: ConfigService) {
        this.ENC_KEY = this.configService.get<string>("ENC_KEY") as string;
        this.IV_LENGTH = Number(this.configService.get<string>("IV_LENGTH") as string);
    }

    async encrypt(plaintext: string): Promise<string> {
        const iv = crypto.randomBytes(this.IV_LENGTH);
        const key = Buffer.from(this.ENC_KEY, "hex");

        const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);

        let encrypted = cipher.update(plaintext, "utf-8", "hex");
        encrypted += cipher.final("hex");

        return `${iv.toString("hex")}::${encrypted}`;
    }

    async decrypt(encryptedData: string): Promise<string> {
        const [iv, encrypteddata] = encryptedData.split("::") as string[];

        const iv_decrypt = Buffer.from(iv, "hex");
        const key = Buffer.from(this.ENC_KEY, "hex");

        const decrypteddata = crypto.createDecipheriv(
            "aes-256-cbc",
            key,
            iv_decrypt
        );

        let plaintext = decrypteddata.update(encrypteddata, "hex", "utf-8");
        plaintext += decrypteddata.final("utf-8");

        return plaintext;
    }

    async hash(
        palintext: string,
        rounds: number = 12,
        minor: "a" | "b" = "b"
    ): Promise<string> {
        const salt = await bcrypt.genSalt(rounds, minor);
        return await bcrypt.hash(palintext, salt);
    }

    async compare(plaintext: string, ciphertext: string): Promise<boolean> {
        return await bcrypt.compare(plaintext, ciphertext);
    }
}
