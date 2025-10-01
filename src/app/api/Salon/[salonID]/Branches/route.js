import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ArrAddIDHandler } from '../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../../instrumentation'
import AddSalonBranchValidator from './validator'

export async function POST(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = AddSalonBranchValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)

    const DBBody = {
        _id: new mongoose.Types.ObjectId(),
        name: body.name,
        LocationData: {},
    }

    if (body.Country) DBBody.LocationData.Country = body.Country
    if (body.State) DBBody.LocationData.State = body.State
    if (body.City) DBBody.LocationData.City = body.City
    if (body.District) DBBody.LocationData.District = body.District
    if (body.Street) DBBody.LocationData.Street = body.Street
    if (body.Alley) DBBody.LocationData.Alley = body.Alley
    if (body.Plate) DBBody.LocationData.Plate = body.Plate
    if (body.Unit) DBBody.LocationData.Unit = body.Unit
    if (body.PostalCode) DBBody.LocationData.PostalCode = body.PostalCode
    if (body.PostAddress) DBBody.LocationData.PostAddress = body.PostAddress
    if (body.LocationMetrix)
        DBBody.LocationData.LocationMetrix = body.LocationMetrix

    if (body.note) DBBody.note = body.note

    Salon.Branches.push(DBBody)

    await Salon.save()

    return NextResponse.json(Salon.Branches)
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)

    return NextResponse.json(Salon.Branches)
}
