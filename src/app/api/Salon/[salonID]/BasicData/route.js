import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import BasicSalonDataValidator from './validator'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'
import { ArrAddIDHandler } from '../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../../instrumentation'

export async function GET (req, context) {
  await ConnectDBHandler()

  const Salon = await SalonModel.findById(context.params.SalonID)

  const CallBackBody = {
    _id: Salon._id,
    name: Salon.name,
    description: Salon.description,
    ProfilePic: Salon.ProfilePic,
    Address: Salon.Address,
    Features: Salon.Features,
    Services: Salon.Features
  }

  return NextResponse.json(CallBackBody)
}

export async function PUT (req, context) {
  const { body, UserID } = await ServerReqHandler(req)

  const { error } = BasicSalonDataValidator(body)
  if (error) return NextResponse.json({ message: error.message })

  const Salon = await SalonModel.findById(context.params.SalonID)

  if (body.SalonName) Salon.name = body.SalonName
  if (body.description) Salon.description = body.description
  if (body.Features) Salon.Features = ArrAddIDHandler(body.Features)

  if (body.mainLicenseNumber)
    Salon.AuthenticateData.mainLicenseNumber = body.mainLicenseNumber

  if (body.Country) Salon.LocationData.Country = body.Country
  if (body.State) Salon.LocationData.State = body.State
  if (body.City) Salon.LocationData.City = body.City
  if (body.District) Salon.LocationData.District = body.District
  if (body.Street) Salon.LocationData.Street = body.Street
  if (body.Alley) Salon.LocationData.Alley = body.Alley
  if (body.Plate) Salon.LocationData.Plate = body.Plate
  if (body.Unit) Salon.LocationData.Unit = body.Unit
  if (body.PostalCode) Salon.LocationData.PostalCode = body.PostalCode
  if (body.LocationMetrix)
    Salon.LocationData.LocationMetrix = body.LocationMetrix

  if (body.SalonPic) Salon.ProfilePic = body.SalonPic
  if (body.TeamLength) Salon.TeamLength = body.TeamLength

  await Salon.save()

  return NextResponse.json(Salon)
}
