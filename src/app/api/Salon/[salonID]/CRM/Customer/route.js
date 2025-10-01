import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { ValidateAddCustomer, deleteValidator } from './validator'
import bcrypt from 'bcrypt'

import {
    SalonCRMModel,
    SalonModel,
} from '../../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ArrAddIDHandler } from '../../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../../../instrumentation'
import { UserModel } from '../../../../../../serverHelpers/DBModels/UserModel'
import { SalonDBMadeCheck } from '../../../../../../serverHelpers/Connections/SalonDBMadeCheck'
import { StrongPasswordGenerator } from '../../../../../../serverHelpers/Funcs/Common/StrongPasswordGenerator'

export async function POST(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = ValidateAddCustomer(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    let err
    const errArr = []
    console.log({ body })
    if (body.isImport && body.isImport === true) {
        for (const member of body.userListArr) {
            const data = await addCustomerHandler({
                PhoneNumber: member.PhoneNumber,
                FullName: member.FullName,
                email: member.email,
                // profilePic: member.profilePic,
                salonID: context.params.salonID,
            })

            if (data.status === 400) {
                err = true

                const errBody = {
                    message: data.message,
                    PhoneNumber: member.PhoneNumber,
                    email: member.email,
                    FullName: member.FullName,
                }

                errArr.push(errBody)
            }
        }
    } else {
        const data = await addCustomerHandler({
            FullName: body.FullName,
            email: body.email,
            profilePic: body.ProfilePicUrl,
            PhoneNumber: body.PhoneNumber,
            EmergencyPhoneNumber: body.EmergencyPhoneNumber,
            Address: body.Address,
            salonID: context.params.salonID,
            birthDate: body.birthDate,
        })

        return NextResponse.json(
            { message: data.message },
            { status: data.status }
        )
    }

    if (err === true) return NextResponse.json(errArr, { status: 400 })

    const CRM = await SalonCRMModel.findOne({
        salonID: context.params.salonID,
    })

    return NextResponse.json(CRM.Customers)
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)

    const CRMID = Salon.CRM[0]

    const CRM = await SalonCRMModel.findById(CRMID)

    if (!CRM.Customers || CRM.Customers.length === 0)
        return NextResponse.json([])

    let finalCallBack = []

    for (const customer of CRM.Customers) {
        const body = {
            _id: customer._id,
            userID: customer.userID,
            manuallyDefined: customer.manuallyDefined,
            JoinTime: customer.JoinTime,
        }

        const user = await UserModel.findById(customer.userID)

        body.profilePic = user.profilePic
        body.FirstName = user.FirstName
        body.LastName = user.LastName

        finalCallBack.push(body)
    }

    return NextResponse.json(finalCallBack)
}
export async function DELETE(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = deleteValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Ids = body.CustomerIds

    const Salon = await SalonModel.findById(context.params.salonID)
    const CRMID = Salon.CRM[0]
    const CRM = await SalonCRMModel.findById(CRMID)

    for (const id of Ids) {
        const customer = CRM.Customers.id(id)
        await customer.deleteOne()
    }

    await CRM.save()

    return NextResponse.json(CRM.Customers)
}

async function addCustomerHandler({
    PhoneNumber,
    FullName,
    email,
    profilePic,
    EmergencyPhoneNumber,
    Address,
    salonID,
    birthDate,
}) {
    let userExistCheck = await UserModel.findOne({
        $or: [{ PhoneNumber: PhoneNumber }],
    })

    if (userExistCheck) {
        if (userExistCheck.PhoneNumber === PhoneNumber)
            return NextResponse.json({
                message: 'Phone number Exist in our DB',
            })
    }

    const CRM = await SalonCRMModel.findOne({
        salonID: salonID,
    })
    const UserNums = await UserModel.countDocuments({})

    //********* create account for customer in user model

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
    //********  add to customers
    const CustomerCRMBody = {
        _id: new mongoose.Types.ObjectId(),
        userID: customerBody._id,
        FullName,
        manuallyDefined: true,
        profilePic,
        PhoneNumber,
        EmergencyPhoneNumber,
        Address,
        birthDate,
        email,
        JoinTime: Math.round(new Date().getTime() / 1000),
    }
    console.log({ CustomerCRMBody })

    CRM.Customers.push(CustomerCRMBody)
    if (email) customerBody.email = email
    if (profilePic) customerBody.profilePic = profilePic

    const user = new UserModel(customerBody)

    const PasswordGenerated = await StrongPasswordGenerator(12)

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(PasswordGenerated, salt)

    // console.log({ user, CC: CRM.Customers })

    await user.save()
    await CRM.save()

    return { status: 200, message: { user, CRM } }
}
