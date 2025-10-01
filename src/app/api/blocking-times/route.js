import BlockingTime from '../../../serverHelpers/DBModels/BlockingTime'
import { ConnectDBHandler } from '../../../../instrumentation'

export async function POST(req) {
  await ConnectDBHandler()
  const body = await req.json()

  try {
    const blocking = await BlockingTime.create(body)
    return Response.json(blocking, { status: 201 })
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}

export async function GET(req) {
  await ConnectDBHandler()

  const { searchParams } = new URL(req.url)
  const salonId = searchParams.get('s')

  if (!salonId) {
    return Response.json({ error: 'Salon ID is required' }, { status: 400 })
  }

  const data = await BlockingTime.find({ salonId })
  return Response.json(data)
}
