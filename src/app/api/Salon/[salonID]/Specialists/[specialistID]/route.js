import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'

import { SalonModel } from '../../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ArrAddIDHandler } from '../../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../../../instrumentation'
import { specialistEditvalidator } from '../SpecialistValidator'

export async function PUT(req, context) {
    const { body, UserID } = await ServerReqHandler(req)
    const { error } = specialistEditvalidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const specialistBody = Salon.Specialists.id(context.params.specialistID)

    if (!specialistBody) return NextResponse.json('specialist Not Exist')

    const updatedFields = [
        'PersonnelID',
        'Email',
        'PhoneNumber',
        'CalendarColor',
        'JobTitle',
        'Address',
        'ProfilePicUrl',
        'StartTime',
        'EndTime',
        'Note',
        'Services',
        'Leaves',
        'birthDate',
        'FullName',
        'Services',
        'WorkExamplePhoto',
    ]

    updatedFields.forEach((key) => {
        if (body[key]) {
            specialistBody[key] = body[key]
        }
    })

    // if (body.Branches)
    //     specialistBody.Branches = await ArrAddIDHandler(body.Branches)
    if (body.Settings.workingDays) {
        if (!specialistBody.Settings) specialistBody.Settings = {}
        specialistBody.Settings.workingDays = body.Settings.workingDays
    }

    if (body.Settings.accessLevel) {
        if (!specialistBody.Settings) specialistBody.Settings = {}
        specialistBody.Settings.accessLevel = body.Settings.accessLevel
    }

    if (body.Settings.commission) {
        if (!specialistBody.Settings) specialistBody.Settings = {}
        specialistBody.Settings.commission = body.Settings.commission
    }
    if (body.Settings.workingDays) {
        if (!specialistBody.Settings) specialistBody.Settings = {}
        specialistBody.Settings.workingDays = body.Settings.workingDays
    }

    await Salon.save()

    return NextResponse.json(Salon)
}
export async function DELETE(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const specialistBody = Salon.Specialists.id(context.params.specialistID)

    await specialistBody.deleteOne()
    await Salon.save()

    return NextResponse.json(Salon.Specialists)
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const specialistBody = Salon.Specialists.id(context.params.specialistID)

    return NextResponse.json(specialistBody)
}
