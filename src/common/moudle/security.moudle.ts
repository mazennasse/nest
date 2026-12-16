import { Module } from "@nestjs/common";
import { SecuritySerivce } from "./security.service.js";

@Module({
    providers:[SecuritySerivce],
    exports:[SecuritySerivce]
})
export class SecurityMoudle{}