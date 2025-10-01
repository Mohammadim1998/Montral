const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export function ValidateAddCustomer(data) {
    const schema = joi.object({
        FullName: joi.string(),
        Address: joi.string(),
        EmergencyPhoneNumber: joi.string(),
        defLang: joi.string(),
        email: joi.string().email(),
        PhoneNumber: joi.string(),
        profilePic: joi.string(),
        JoinTime: joi.number(),
        isImport: joi.boolean(),
        birthDate: joi.number(),
        userListArr: joi.array().items({
            FullName: joi.string(),
            email: joi.string().email(),
            PhoneNumber: joi.string(),
            profilePic: joi.string(),
        }),
    })
    return schema.validate(data)
}
export function deleteValidator(data) {
    const schema = joi.object({
        CustomerIds: joi.array().required(),
    })
    return schema.validate(data)
}
