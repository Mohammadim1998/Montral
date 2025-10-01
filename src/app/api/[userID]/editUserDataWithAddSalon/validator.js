import joi from 'joi'
joi.objectId = require('joi-objectid')(joi)

const registerSchema = joi.object({
    FirstName: joi.string().optional(),
    LastName: joi.string().optional(),
    PhoneNumber: joi.string().optional(),
    SalonName: joi.string().optional(),
    FullName: joi.string().optional(),
    mainLicenseNumber: joi.string().optional(),
    SalonPic: joi.string().optional(),
    noLocation: joi.boolean().optional(),
    Categories: joi.array().optional(),
    TeamLength: joi.number().optional(),
})

const editSchema = joi.object({
    FirstName: joi.string().required(),
    LastName: joi.string().required(),
    PhoneNumber: joi.string().required(),
    SalonName: joi.string().required(),
    mainLicenseNumber: joi.string().required(),
    SalonPic: joi.string().required(),
    noLocation: joi.boolean().required(),
    Categories: joi.array().required(),
    TeamLength: joi.number().required(),
    // فیلدهای اجباری دیگر...
})

export function validateRegister(data) {
    return registerSchema.validate(data)
}

export function validateEdit(data) {
    return editSchema.validate(data)
}

///////////////////////قبلی
// const joi = require('joi')
// joi.objectId = require('joi-objectid')(joi)
// const { joiPasswordExtendCore } = require('joi-password')
// const joiPassword = joi.extend(joiPasswordExtendCore)

// export default function validator(data) {
//     const schema = joi.object({
//         FirstName: joi.string().required(),
//         LastName: joi.string().required(),
//         defLang: joi.string(),
//         email: joi.string().email(),
//         PhoneNumber: joi.string(),
//         SalonName: joi.string().required().required(),
//         mainLicenseNumber: joi.string().required(),
//         SalonPic: joi.string().required(),
//         // Country: joi.object(),
//         State: joi.object(),
//         City: joi.object(),
//         Alley: joi.string(),
//         Plate: joi.string(),
//         Unit: joi.string(),
//         PostalCode: joi.string(),
//         // PostAddress: joi.string(),
//         LocationMetrix: joi.object(),
//         noLocation: joi.boolean().required(),
//         Categories: joi.array().required(),
//         TeamLength: joi.number().required(),
//     })
//     return schema.validate(data)
// }
