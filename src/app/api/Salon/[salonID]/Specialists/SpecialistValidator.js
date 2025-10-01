const joi = require('joi')
const JoiObjectId = require('joi-objectid')(joi)

const LeaveSchema = joi.object({
    leaveTime: joi.number().required(),
    startTime: joi.string().required(),
    endTime: joi.string().required(),
    inLoop: joi.boolean().default(false),
    description: joi.string().required(),
})
export function specialistCreatevalidator(data) {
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
        birthDate: joi.number(),
        Services: joi.array().items({
            serviceID: joi.string().required(),
            name: joi.string().required(),
            Price: joi
                .object()
                .keys({
                    _id: JoiObjectId(),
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
        workStatus: joi
            .array()
            .items(joi.string().valid('archive', 'active', 'onlineReserve'))
            .default(['active']),
        Leaves: joi.array().items(LeaveSchema),
    })
    return schema.validate(data)
}

export function specialistEditvalidator(data) {
    const schema = joi.object({
        FullName: joi.string(),
        ProfilePicUrl: joi.string(),
        Email: joi.string(),
        PhoneNumber: joi.string(),
        CalendarColor: joi.string(),
        JobTitle: joi.string(),
        StartTime: joi.number(),
        EndTime: joi.number(),
        Note: joi.string(),
        Services: joi.array().items({
            serviceID: joi.string().required(),
            name: joi.string().required(),
            Price: joi
                .object()
                .keys({
                    _id: JoiObjectId(),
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
            _id: JoiObjectId(),
            workImg: joi.string(),
            workImgCategory: joi.string(),
        }),
        Address: joi.string(),
        PersonnelID: joi.string(),
        birthDate: joi.number(),
        Settings: joi.object().keys({
            accessLevel: joi.string(),
            commission: joi.number(),
            workingDays: joi.array().items({
                _id: JoiObjectId(),
                weekdayName: joi.string().required(),
                startTime: joi.string().required(),
                endTime: joi.string().required(),
            }),
        }),
        workStatus: joi
            .array()
            .items(joi.string().valid('archive', 'active', 'onlineReserve'))
            .default(['active']),
        Leaves: joi.array().items(LeaveSchema),
    })
    return schema.validate(data)
}
