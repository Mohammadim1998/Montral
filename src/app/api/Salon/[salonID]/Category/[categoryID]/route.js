import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import AddSalonCategoryValidator from '../validator'
import { ArrAddIDHandler } from '../../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { SalonModel } from '../../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ConnectDBHandler } from '../../../../../../../instrumentation'

export async function PUT(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = AddSalonCategoryValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Category = Salon.Categories.id(context.params.categoryID)

    if (body.name) Category.name = body.name
    if (body.color) Category.color = body.color
    //! for allowing falsy values(empty string)
    if ('description' in body) Category.description = body.description

    await Salon.save()

    return NextResponse.json(Salon.Categories)
}

export async function DELETE(req, context) {
    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Category = Salon.Categories.id(context.params.categoryID)

    await Category.deleteOne()
    await Salon.save()

    return NextResponse.json(Salon.Categories)
}
