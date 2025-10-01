import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'
const { Schema } = mongoose

const GusetOTPSchema = new Schema(
    {
        _id: Schema.Types.ObjectId,
        email: {
            type: String,
        },
        PhoneNumber: {
            type: String,
        },
        OTPCode: { type: Number },
    },
    { timestamps: true }
)

GusetOTPSchema.index({ createdAt: 1 }, { expireAfterSeconds: 300 })

const UserSalonLangsSchema = new Schema({
    _id: Schema.Types.ObjectId,
    defLang: { type: String },
    name: { type: String },
    role: { type: String },
})

const UserSalonSchema = new Schema({
    _id: Schema.Types.ObjectId,
    defLang: { type: String, default: 'fa' },
    name: { type: String },
    SalonID: { type: String },
    role: { type: String },
    Joined: { type: Boolean },
    IsChild: { type: Boolean, default: false },
    ParentID: { type: String },
    Langs: [UserSalonLangsSchema],
})

const UserModelLangsSchema = new Schema({
    _id: Schema.Types.ObjectId,
    defLang: { type: String },
    FirstName: {
        type: String,
    },
    LastName: {
        type: String,
    },
})

const userOrdersSchema = new Schema({
    _id: Schema.Types.ObjectId,
    salonID: Schema.Types.ObjectId,
    orderID: Schema.Types.ObjectId,
    name: { type: String },
})

const UserSchema = new Schema({
    _id: Schema.Types.ObjectId,
    defLang: { type: String, default: 'fa' },
    salonDefinedID: Schema.Types.ObjectId,
    FullName: {
        type: String,
    },

    email: {
        type: String,
    },
    SubscriptionCode: { type: Number },
    JoinTime: { type: Number },
    PhoneNumber: { type: String, unique: false },
    EmergencyPhoneNumber: { type: String },
    profilePic: {
        type: String,
    },
    orders: [userOrdersSchema],
    isBusiness: { type: Boolean, default: false },
    UserSalons: [UserSalonSchema],
    Address: { type: String },
    password: {
        type: String,
    },
    Langs: [UserModelLangsSchema],
  role: {
    type: String,
    enum: ['owner', 'specialist', 'customer'],
    default: function() {  
        return this.isBusiness ? 'owner' : 'specialist';
    }
},
     status: {
        type: String,
        enum: ["pending", "verified", "rejected"],
        required: false,
    }
},{ timestamps: true })

UserSchema.methods.generateAuthToken = function () {
    const data = {
        _id: this._id,
    }

    return jwt.sign(data, process.env.NEXT_PUBLIC_JWTPrivateKey, {
        expiresIn: '7d',
    })
}

export const UserModel =
    mongoose.models.UserSchema || mongoose.model('UserSchema', UserSchema)

export const GusetOTPModel =
    mongoose.models.GusetOTPSchema ||
    mongoose.model('GusetOTPSchema', GusetOTPSchema)
