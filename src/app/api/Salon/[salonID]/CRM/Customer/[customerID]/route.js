import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'

import {
    SalonCRMModel,
    SalonModel,
} from '../../../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ArrAddIDHandler } from '../../../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../../../../instrumentation'
import { SalonDBMadeCheck } from '../../../../../../../serverHelpers/Connections/SalonDBMadeCheck'
import { ValidateAddCustomer } from '../validator'

export async function PUT(req, { params }) {
    const { body, UserID } = await ServerReqHandler(req)
    const { error } = ValidateAddCustomer(body)
    if (error) return NextResponse.json({ message: error.message })

    const updatedFields = [
        'PhoneNumber',
        'FullName',
        'email',
        'profilePic',
        'EmergencyPhoneNumber',
        'Address',
        'birthDate',
    ]
    await ConnectDBHandler()

    const CRM = await SalonCRMModel.findOne({
        salonID: params.salonID,
    })
    if (!CRM) {
        return res.status(400).json({ message: 'no crm found!', status: false })
    }
    const customer = CRM.Customers.id(params.customerID)
    if (!customer) {
        return res
            .status(400)
            .json({ message: 'no customer found!', status: false })
    }
    updatedFields.forEach((key) => {
        if (body[key]) {
            customer[key] = body[key]
        }
    })
    await CRM.save()
    return NextResponse.json({ customer, CRM })
}

export async function DELETE(req, { params }) {
    try {
        const { UserID } = await ServerReqHandler(req)
        await ConnectDBHandler()

        const result = await SalonCRMModel.findOneAndUpdate(
            { salonID: params.salonID },
            { $pull: { Customers: { _id: params.customerID } } },
            { new: true }
        )

        if (!result) {
            return NextResponse.json(
                { message: 'No CRM found!', status: false },
                { status: 404 }
            )
        }

        return NextResponse.json(result)
    } catch (err) {
        console.error(err)
        return NextResponse.json(
            { message: 'Server error', status: false },
            { status: 500 }
        )
    }
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const CRM = await SalonCRMModel.findOne({
        salonID: context.params.salonID,
    })
    const customer = CRM?.Customers.find(
        (item) => item.userID == context.params.customerID
    )

    return NextResponse.json(customer)
}
