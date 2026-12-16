
import { MongooseModule, Prop, Schema, SchemaFactory, Virtual } from "@nestjs/mongoose";
import { IUser } from "../interface/user.interface.js";
import { ProviderEnum } from "../enum/provider.enum.js";
import { AccountStatusEnum, GenderEnum } from "../enum/user.gender.js";
import { Role } from "../enum/role.js";
import { HydratedDocument } from "mongoose";
import { SecurityMoudle } from "../moudle/security.moudle.js";
import { SecuritySerivce } from "../moudle/security.service.js";

@Schema({
    timestamps: true,
    strict: true,
    strictQuery: true,
    validateBeforeSave: true,
    autoIndex: true,
    toJSON: {
        virtuals: true,
    },
    toObject: {
        virtuals: true,
    },
})
export class User implements IUser {
    @Prop({
        type: String,
        required: true,
        minLength: 2,
        maxLength: 25,
        trim: true,
    })
    firstName!: string;

    @Prop({
        type: String,
        required: true,
        minLength: 2,
        maxLength: 25,
        trim: true,
    })
    LastName!: string;

    @Virtual({
        set: function (this: IUser, value: string) {
            const [fName, lName] = value?.split(" ") || [];
            this.firstName = fName;
            this.LastName = lName;
        },
        get: function (this: IUser) {
            return `${this.firstName} ${this.LastName}`;
        }
    })
    username?: string | undefined;

    @Prop({
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    })
    email!: string;

    @Prop({
        type: String,
        required: function (this: User) {
            return this.provider === ProviderEnum.SYSTEM;
        },
    })
    password: string;

    @Prop({
        type: Boolean,
        default: false,
    })
    isPrivate!: boolean;

    @Prop({
        type: Number,
        enum: Object.values(GenderEnum).filter(
            (value) => typeof value === "number",
        ),
        default: GenderEnum.MALE,
    })
    gender!: GenderEnum;

    @Prop({
        type: Number,
        enum: Object.values(Role).filter(
            (value) => typeof value === "number",
        ),
        default: Role.USER,
    })
    role!: Role;

    @Prop({
        type: Number,
        enum: Object.values(ProviderEnum).filter(
            (value) => typeof value === "number",
        ),
        default: ProviderEnum.SYSTEM,
    })
    provider!: ProviderEnum;

    @Prop({
        type: Boolean,
        default: false,
    })
    twoStepVerification!: boolean;

    @Prop({ type: String })
    phone?: string;

    @Prop({ type: Date })
    DOB?: Date;

    @Prop({ type: Date })
    confirmEmail?: Date;

    @Prop({ type: String })
    image?: string;

    @Prop({ type: Date })
    changeCredintailsTime?: Date;

    @Prop({
        type: Number,
        enum: Object.values(AccountStatusEnum).filter(
            (value) => typeof value === "number",
        ),
        default: AccountStatusEnum.ACTIVE,
    })
    status!: AccountStatusEnum;

    @Prop({ type: Date })
    changeStatusAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

export type HUser = HydratedDocument<IUser>;

export const UserModel = MongooseModule.forFeatureAsync([
    {
        name: User.name,
        imports: [SecurityMoudle],
        inject: [SecuritySerivce],
        useFactory: (securitySerivce: SecuritySerivce) => {
            const schema = UserSchema;

            // Validate Hook
            UserSchema.pre("validate", function () {
                if (
                    this.provider === ProviderEnum.GOOGLE &&
                    this.password
                ) {
                    throw new Error("Google users cannot provide a password");
                }
            });

            // Save Hook
            UserSchema.pre("save", async function () {
                if (this.isModified("password") && this.password) {
                    this.password = await securitySerivce.hash(this.password);
                }

                if (this.isModified("phone") && this.phone) {
                    this.phone = await securitySerivce.encrypt(this.phone);
                }
            });

            // Find Hooks
            UserSchema.pre(["findOne", "find", "countDocuments"], function () {
                const query = this.getFilter();
                console.log({ qbefore: query });

                if (query.paranoid != false) {
                    this.setQuery({
                        ...query,
                        status: { $ne: AccountStatusEnum.ARCHIVE }
                    });
                }
            });

            // Update Hooks
            UserSchema.pre(
                ["updateOne", "updateMany", "findOneAndUpdate"],
                function () {
                    const query = this.getFilter();
                    const updateData = this.getUpdate() as any;

                    const status = updateData.$set?.status ?? updateData.status;

                    if (status === AccountStatusEnum.ARCHIVE) {
                        this.setQuery({
                            ...query,
                            status: { $ne: AccountStatusEnum.ARCHIVE }
                        });
                    }

                    if (status === undefined && query.paranoid === true) {
                        this.setQuery({
                            ...query,
                            status: { $ne: AccountStatusEnum.ARCHIVE }
                        });
                    }

                    if (status !== undefined) {
                        this.setUpdate({
                            ...updateData,
                            $set: {
                                ...updateData.$set,
                                changeStatusAt: new Date()
                            }
                        });
                    }
                }
            );

            // Delete Hooks
            UserSchema.pre(
                ["deleteOne", "deleteMany", "findOneAndDelete"],
                function () {
                    const query = this.getFilter();

                    if (!query.force) {
                        this.setQuery({
                            ...query,
                            status: { $eq: AccountStatusEnum.ARCHIVE }
                        });
                    }
                }
            );

            return schema;
        },
    },
]);
