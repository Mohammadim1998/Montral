import { NextResponse } from 'next/server'
import businessAutenticateValidator from './validator'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'
import { ConnectDBHandler } from '../../../../../../instrumentation'

export async function POST (req, context) {
  const body = await req.json()

  const { error } = businessAutenticateValidator(body)
  if (error) return NextResponse.json({ message: error.message })

  await ConnectDBHandler()

  const Salon = await SalonModel.findById(context.params.SalonID)

  if (body.mainLicense) Salon.AuthenticateData.mainLicense = body.mainLicense

  if (body.AddressInLicense)
    Salon.AuthenticateData.AddressInLicense = body.AddressInLicense

  if (body.MobileNumberInLicense)
    Salon.AuthenticateData.MobileNumberInLicense = body.MobileNumberInLicense

  if (body.LicensesFiles)
    Salon.AuthenticateData.LicensesFiles = body.LicensesFiles

  if (body.MeliCode) Salon.OwnerData.MeliCode = body.MeliCode
  if (body.MeliPic) Salon.OwnerData.MeliPic = body.MeliPic
  if (body.PaymentDatas) Salon.OwnerData.PaymentDatas = body.PaymentDatas

  await Salon.save()

  return NextResponse.json(Salon)
}
