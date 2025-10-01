import { NextResponse } from 'next/server'
import { ConnectDBHandler } from 'instrumentation'
import Reservation from '../../../../serverHelpers/DBModels/ReservationModel'

export async function POST(req) {
    try {
        await ConnectDBHandler()
        const body = await req.json()

        const { salonID, customerID, serviceID, price } =
            body
        if (
            !salonID ||
            !customerID ||
            !serviceID ||
            !price
            
        ) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            )
        }

        const newReservation = await Reservation.create({
            salonID,
            customerID,
            serviceID,
            price,
           
        })

        return NextResponse.json(
            { message: 'Reservation created', data: newReservation },
            { status: 201 }
        )
    } catch (error) {
        console.error('API error:', error)
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        )
    }
}
