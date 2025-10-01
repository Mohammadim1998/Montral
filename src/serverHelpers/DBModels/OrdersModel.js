const mongoose = require('mongoose')
const { Schema } = mongoose

const OrderSchema = new Schema({
    _id: Schema.Types.ObjectId,
    defLang: { type: String, default: 'fa' },
    salonID: Schema.Types.ObjectId,
    userID: Schema.Types.ObjectId,
    userName: { type: String },
    salonManuallyAdded: { type: Boolean, default: false },
    startTime: { type: Number },
    serviceDuration: { type: Number },
    endTime: { type: Number },
    createdAt: { type: Number, default: new Date().getTime() },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed'],
        default: 'pending',
    },

    orderedServices: [
        {
            _id: Schema.Types.ObjectId,
            serviceID: Schema.Types.ObjectId,
            isType: { type: Boolean, default: false },
            TypeID: Schema.Types.ObjectId,
            specialistID: Schema.Types.ObjectId,
            specialistName: { type: String },
            name: { type: String },

            startTime: { type: Number },
            duration: { type: Number },

            Price: {
                value: { type: Number },
                Currency: { type: String, default: 'IR-Toman' },
            },
        },
    ],

    notes: [
        {
            _id: Schema.Types.ObjectId,
            note: { type: String },
        },
    ],

    totalPrice: {
        value: { type: Number },
        Currency: { type: String, default: 'IR-Toman' },
    },
})

export const OrdersModel =
    mongoose.models.OrderSchema || mongoose.model('OrderSchema', OrderSchema)
