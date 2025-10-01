const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export default function AddSalonServiceValidator(data) {
    const schema = joi.object({
        FullName: joi.string().required(),
        ProfilePicUrl: joi.string(),
        Email: joi.string(),
        PhoneNumber: joi.string().required(),
        CalendarColor: joi.string(),
        JobTitle: joi.string().required(),
        StartTime: joi.number(),
        EndTime: joi.number(),
        Note: joi.string(),
        Services: joi.array().items({
            serviceID: joi.string().required(),
            name: joi.string().required(),
            Price: joi
                .object()
                .keys({
                    _id: joi.string().optional(),
                    value: joi.number().required(),
                    type: joi.string().required(),
                    time: joi.object().keys({
                        value: joi.string().required(),
                        unit: joi.string().required(),
                    }),
                })
                .required(),
        }),
        WorkExamplePhoto: joi.array().items({
            workImg: joi.string(),
            workImgCategory: joi.string(),
        }),
        Address: joi.string().required(),
        PersonnelID: joi.string().required(),
        Settings: joi.object().keys({
            accessLevel: joi.string(),
            commission: joi.number(),
            workingDays: joi.array().items({
                weekdayName: joi.string().required(),
                startTime: joi.string().required(),
                endTime: joi.string().required(),
            }),
        }),
    })
    return schema.validate(data)
}

// specialist
