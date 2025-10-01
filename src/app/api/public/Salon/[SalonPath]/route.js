import { ConnectDBHandler } from '../../../../../../instrumentation'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'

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
