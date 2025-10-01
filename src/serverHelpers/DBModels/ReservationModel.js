import mongoose from 'mongoose'

const ReservationSchema = new mongoose.Schema({
    salonID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Salon',
        required: true,
    },
    customerID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    serviceID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true,
    },
    price: { type: Number, required: true },
    // duration: { type: Number, required: true },
    // notes: [{ note: String }],
    // date: { type: Date, required: true },
    // createdAt: { type: Date, default: Date.now },
})

export default mongoose.models.Reservation ||
    mongoose.model('Reservation', ReservationSchema)
