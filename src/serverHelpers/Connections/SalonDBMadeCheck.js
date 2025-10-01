import mongoose from 'mongoose'
import { SalonCRMModel, SalonModel } from '../DBModels/SalonModel'

export const SalonDBMadeCheck = async salonID => {
  const Salon = await SalonModel.findById(salonID)

  if (!Salon.CRM || Salon.CRM.length === 0) {
    const CRM = new SalonCRMModel({
      _id: new mongoose.Types.ObjectId(),
      salonID: salonID,
      Customers: [],
      Orders: []
    })

    Salon.CRM.push(CRM._id)

    await CRM.save()
  }

  await Salon.save()

  return true
}
