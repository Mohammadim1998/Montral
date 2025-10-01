import mongoose from 'mongoose'
import { SalonCRMModel } from '../DBModels/SalonModel'
import { UserModel } from '../DBModels/UserModel'
import { StrongPasswordGenerator } from '../Funcs/Common/StrongPasswordGenerator'
import bcrypt from 'bcrypt'

export default async function addCustomerHandler({
    PhoneNumber,
    FullName,
    email,
    profilePic,
    EmergencyPhoneNumber,
    Address,
    salonID,
}) {
    let userExistCheck = await UserModel.findOne({
        $or: [{ PhoneNumber: PhoneNumber }],
    })

    if (userExistCheck) {
        if (userExistCheck.PhoneNumber === PhoneNumber) {
            const err = new Error('phoneNumberExistInDB')
            err.status = 400
            throw err
        }
    }

    const CRM = await SalonCRMModel.findOne({
        salonID: salonID,
    })
    console.log(CRM)
    if (!CRM) {
        throw new Error(`crm nof found for ${salonID}`)
    }
    const UserNums = await UserModel.countDocuments({})

    const customerBody = {
        _id: new mongoose.Types.ObjectId(),
        salonDefinedID: salonID,
        FullName,
        PhoneNumber,
        SubscriptionCode: 1000 + UserNums + 1,
        EmergencyPhoneNumber,
        Address,
        JoinTime: Math.round(new Date().getTime() / 1000),
        isBusiness: false,
    }
    if (email) customerBody.email = email
    if (profilePic) customerBody.profilePic = profilePic

    const CustomerCRMBody = {
        _id: new mongoose.Types.ObjectId(),
        userID: customerBody._id,
        FullName,
        manuallyDefined: true,
        profilePic,
        PhoneNumber,
        EmergencyPhoneNumber,
        Address,
        JoinTime: Math.round(new Date().getTime() / 1000),
    }
    if (email) CustomerCRMBody.email = email
    console.log({ CustomerCRMBody })
    CRM.Customers.push(CustomerCRMBody)
    const user = new UserModel(customerBody)

    const PasswordGenerated = await StrongPasswordGenerator(12)

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(PasswordGenerated, salt)

    console.log({ user, CC: CRM.Customers })

    await user.save()
    await CRM.save()

    return { status: 200, message: { user, CRM } }
}
