import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'

import { SalonModel } from '../../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ArrAddIDHandler } from '../../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../../../instrumentation'
import AddSalonBranchValidator from '../validator'

export async function PUT(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = AddSalonBranchValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Branch = Salon.Branches.id(context.params.branchID)

    if (body.name) Branch.name = body.name
    if (body.note) Branch.note = body.note

    if (body.Country) Branch.LocationData.Country = body.Country
    if (body.State) Branch.LocationData.State = body.State
    if (body.City) Branch.LocationData.City = body.City
    if (body.District) Branch.LocationData.District = body.District
    if (body.Street) Branch.LocationData.Street = body.Street
    if (body.Alley) Branch.LocationData.Alley = body.Alley
    if (body.Plate) Branch.LocationData.Plate = body.Plate
    if (body.Unit) Branch.LocationData.Unit = body.Unit
    if (body.PostalCode) Branch.LocationData.PostalCode = body.PostalCode
    if (body.PostAddress) Branch.LocationData.PostAddress = body.PostAddress
    if (body.LocationMetrix)
        Branch.LocationData.LocationMetrix = body.LocationMetrix

    await Salon.save()

    return NextResponse.json(Salon.Branches)
}

export async function DELETE(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Branch = Salon.Branches.id(context.params.branchID)

    await Branch.deleteOne()
    await Salon.save()

    return NextResponse.json(Salon.Branches)
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Branch = Salon.Branches.id(context.params.branchID)

    return NextResponse.json(Branch)
}
