const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)
const { joiPasswordExtendCore } = require('joi-password')
const joiPassword = joi.extend(joiPasswordExtendCore)

export default function LoginValidator(data) {
    const schema = joi.object({
        PhoneNumber: joi.string().required(),
        OTPCode: joi.number().required(),
    })
    return schema.validate(data)
}
